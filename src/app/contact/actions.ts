"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { createHash } from "node:crypto";
import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site";

const requiredFields = ["name", "phone", "email", "service", "message"] as const;
const fieldLimits = {
  name: 80,
  phone: 30,
  email: 254,
  service: 80,
  message: 4000,
} as const;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ontarioPostalPattern = /^[KLMNP]\d[ABCEGHJKLMNPRSTVWXYZ]\d[ABCEGHJKLMNPRSTVWXYZ]\d$/;

function normalizePostalCode(value: string) {
  return value.toUpperCase().replace(/[\s-]+/g, "");
}

function formatPostalCode(normalized: string) {
  return `${normalized.slice(0, 3)} ${normalized.slice(3)}`;
}

const estimateOptions = {
  areas: ["Kitchen", "Bathroom", "Basement", "Living room", "Bedroom", "Hallway & stairs", "Exterior", "Whole home"],
  propertyType: ["Detached house", "Semi-detached", "Townhouse", "Condo", "Commercial"],
  projectSize: ["Under 200 sq ft", "200–500 sq ft", "500–1,000 sq ft", "Over 1,000 sq ft", "Not sure"],
  workNeeded: ["Demolition & removal", "Plumbing", "Electrical", "Flooring", "Tiling", "Painting", "Drywall & framing", "Structural changes", "Finishing & trim"],
  hasDesign: ["Yes", "No", "Working on it"],
  permitHelp: ["Yes", "No", "Not sure"],
  startTime: ["As soon as possible", "Within 1 month", "In 1–3 months", "In 3–6 months", "Just getting estimates"],
  budgetRange: ["Under $10,000", "$10,000–$25,000", "$25,000–$50,000", "$50,000–$100,000", "Over $100,000", "Not sure yet"],
} as const;

function pickAllowed(formData: FormData, key: string, allowed: readonly string[]) {
  return formData.getAll(key).filter((value): value is string => typeof value === "string" && allowed.includes(value));
}

function pickAllowedSingle(formData: FormData, key: string, allowed: readonly string[]) {
  return pickAllowed(formData, key, allowed)[0] ?? "";
}
const headerBreakPattern = /[\r\n]/;
const htmlPattern = /<[^>]*>|(?:javascript|data):/i;
const urlPattern = /(?:https?:\/\/|www\.)/gi;
const minimumSubmissionTimeMs = 3_000;
const maximumSubmissionTimeMs = 2 * 60 * 60 * 1_000;
const duplicateWindowMs = 30_000;
const rateLimitWindowMs = 10 * 60 * 1_000;
const maximumRequestsPerWindow = 5;

type SubmissionRecord = {
  count: number;
  firstSeenAt: number;
  lastFingerprint?: string;
  lastSubmissionAt?: number;
};

const submissionRecords = new Map<string, SubmissionRecord>();

function getField(formData: FormData, key: (typeof requiredFields)[number]) {
  const value = formData.get(key);

  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT ?? 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    throw new Error("missing_email_config");
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidSubmission(values: Record<(typeof requiredFields)[number], string>, isCareerForm: boolean) {
  if (
    values.name.length === 0 ||
    values.name.length > fieldLimits.name ||
    values.phone.length === 0 ||
    values.phone.length > fieldLimits.phone ||
    values.email.length === 0 ||
    values.email.length > fieldLimits.email ||
    values.service.length > fieldLimits.service ||
    values.message.length > fieldLimits.message ||
    !emailPattern.test(values.email) ||
    headerBreakPattern.test(values.name) ||
    headerBreakPattern.test(values.email) ||
    headerBreakPattern.test(values.phone) ||
    htmlPattern.test(values.name)
  ) {
    return false;
  }

  if (
    isCareerForm &&
    (values.service.length === 0 ||
      values.message.length < 20 ||
      htmlPattern.test(values.message) ||
      (values.message.match(urlPattern)?.length ?? 0) > 2)
  ) {
    return false;
  }

  return true;
}

async function verifyTurnstile(token: string, remoteIp: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    return true;
  }

  if (!token) {
    return false;
  }

  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (remoteIp !== "unknown") {
    body.set("remoteip", remoteIp);
  }

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body,
      cache: "no-store",
    });
    const result = (await response.json()) as { success?: boolean; action?: string };

    return result.success === true && (!result.action || result.action === "contact-form");
  } catch (error) {
    console.error("Turnstile verification failed:", error);
    return false;
  }
}

function isRateLimited(key: string, fingerprint: string) {
  const now = Date.now();
  const record = submissionRecords.get(key);

  if (!record || now - record.firstSeenAt > rateLimitWindowMs) {
    submissionRecords.set(key, { count: 1, firstSeenAt: now, lastFingerprint: fingerprint, lastSubmissionAt: now });
    return false;
  }

  if (record.lastFingerprint === fingerprint && record.lastSubmissionAt && now - record.lastSubmissionAt < duplicateWindowMs) {
    return true;
  }

  record.count += 1;
  record.lastFingerprint = fingerprint;
  record.lastSubmissionAt = now;
  submissionRecords.set(key, record);

  return record.count > maximumRequestsPerWindow;
}

export async function sendContactEmail(formData: FormData) {
  const isCareerForm = formData.get("formType") === "career";
  const returnPath = isCareerForm ? "/careers" : "/contact";
  const values = {
    name: getField(formData, "name"),
    phone: getField(formData, "phone"),
    email: getField(formData, "email"),
    service: getField(formData, "service"),
    message: getField(formData, "message"),
  };
  const careerDetails = isCareerForm
    ? {
        location: String(formData.get("candidateLocation") ?? "").trim().slice(0, 100),
        experience: String(formData.get("experienceYears") ?? "").trim().slice(0, 60),
        availability: String(formData.get("availability") ?? "").trim().slice(0, 60),
        preference: String(formData.get("employmentPreference") ?? "").trim().slice(0, 60),
        workAuthorization: formData.get("authorizedToWork") === "Yes" ? "Yes" : "No",
        driversLicence: formData.get("driversLicence") === "Yes" ? "Yes" : "No",
        ownTools: formData.get("ownTools") === "Yes" ? "Yes" : "No",
        canTravel: formData.get("canTravel") === "Yes" ? "Yes" : "No",
      }
    : null;
  const estimateDetails = !isCareerForm
    ? {
        areas: pickAllowed(formData, "areas", estimateOptions.areas),
        propertyType: pickAllowedSingle(formData, "propertyType", estimateOptions.propertyType),
        projectSize: pickAllowedSingle(formData, "projectSize", estimateOptions.projectSize),
        workNeeded: pickAllowed(formData, "workNeeded", estimateOptions.workNeeded),
        hasDesign: pickAllowedSingle(formData, "hasDesign", estimateOptions.hasDesign),
        permitHelp: pickAllowedSingle(formData, "permitHelp", estimateOptions.permitHelp),
        startTime: pickAllowedSingle(formData, "startTime", estimateOptions.startTime),
        budgetRange: pickAllowedSingle(formData, "budgetRange", estimateOptions.budgetRange),
      }
    : null;
  const resume = formData.get("resume");
  const acceptedResumeTypes = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ]);
  const validResume =
    isCareerForm &&
    resume instanceof File &&
    resume.size > 0 &&
    resume.size <= 4 * 1024 * 1024 &&
    acceptedResumeTypes.has(resume.type);

  const postalCode = normalizePostalCode(String(formData.get("postalCode") ?? ""));
  const honeypot = formData.get("website");
  const startedAt = Number(formData.get("formStartedAt"));
  const elapsed = Date.now() - startedAt;

  if (!isCareerForm && !ontarioPostalPattern.test(postalCode)) {
    redirect(`${returnPath}?error=postal`);
  }

  if (
    (typeof honeypot === "string" && honeypot.trim().length > 0) ||
    !Number.isFinite(startedAt) ||
    elapsed < minimumSubmissionTimeMs ||
    elapsed > maximumSubmissionTimeMs ||
    !isValidSubmission(values, isCareerForm) ||
    (isCareerForm && (!careerDetails?.location || !careerDetails.experience || !careerDetails.availability || !careerDetails.preference || careerDetails.workAuthorization !== "Yes")) ||
    (resume instanceof File && resume.size > 0 && !validResume)
  ) {
    redirect(`${returnPath}?error=invalid`);
  }

  const requestHeaders = await headers();
  const remoteIp = requestHeaders.get("cf-connecting-ip") ?? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const turnstileToken = formData.get("cf-turnstile-response");
  const isHuman = await verifyTurnstile(typeof turnstileToken === "string" ? turnstileToken : "", remoteIp);

  if (!isHuman) {
    redirect(`${returnPath}?error=verification`);
  }

  const fingerprint = createHash("sha256")
    .update(`${values.email.toLowerCase()}|${values.phone}|${values.message}`)
    .digest("hex");
  const rateLimitKey = `${remoteIp}|${values.email.toLowerCase()}`;

  if (isRateLimited(rateLimitKey, fingerprint)) {
    redirect(`${returnPath}?error=rate-limit`);
  }

  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;
  const from = process.env.SMTP_FROM ?? process.env.SMTP_USER;
  const requestLabel = isCareerForm ? "career inquiry" : "estimate request";
  const subject = `New ${requestLabel} from ${values.name.replace(headerBreakPattern, " ")}`;
  const estimatePairs: [string, string][] = estimateDetails
    ? [
        ["Areas included", estimateDetails.areas.join(", ")],
        ["Property type", estimateDetails.propertyType],
        ["Approximate area", estimateDetails.projectSize],
        ["Work needed", estimateDetails.workNeeded.join(", ")],
        ["Drawings or design", estimateDetails.hasDesign],
        ["Permit help", estimateDetails.permitHelp],
        ["Planned start", estimateDetails.startTime],
        ["Budget range", estimateDetails.budgetRange],
      ].filter((pair): pair is [string, string] => pair[1].length > 0)
    : [];
  const text = [
    `New ${requestLabel}`,
    "",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    ...(isCareerForm ? [] : [`Postal code: ${formatPostalCode(postalCode)}`]),
    ...(isCareerForm ? [`Area of interest: ${values.service}`] : values.service ? [`Project type: ${values.service}`] : []),
    ...(careerDetails
      ? [
          `Location: ${careerDetails.location}`,
          `Experience: ${careerDetails.experience}`,
          `Availability: ${careerDetails.availability}`,
          `Employment preference: ${careerDetails.preference}`,
          `Authorized to work in Canada: ${careerDetails.workAuthorization}`,
          `Driver's licence / transportation: ${careerDetails.driversLicence}`,
          `Own tools / safety equipment: ${careerDetails.ownTools}`,
          `Can travel across the GTA: ${careerDetails.canTravel}`,
        ]
      : []),
    ...estimatePairs.map(([label, value]) => `${label}: ${value}`),
    ...(isCareerForm ? ["", "Experience and introduction:", values.message] : []),
  ].join("\n");
  const safeValues = {
    name: escapeHtml(values.name),
    phone: escapeHtml(values.phone),
    email: escapeHtml(values.email),
    service: escapeHtml(values.service),
    message: escapeHtml(values.message),
  };

  const html = `
    <h2>New ${requestLabel}</h2>
    <p><strong>Name:</strong> ${safeValues.name}</p>
    <p><strong>Phone:</strong> ${safeValues.phone}</p>
    <p><strong>Email:</strong> ${safeValues.email}</p>
    ${isCareerForm ? "" : `<p><strong>Postal code:</strong> ${escapeHtml(formatPostalCode(postalCode))}</p>`}
    ${isCareerForm ? `<p><strong>Area of interest:</strong> ${safeValues.service}</p>` : values.service ? `<p><strong>Project type:</strong> ${safeValues.service}</p>` : ""}
    ${estimatePairs.map(([label, value]) => `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}</p>`).join("")}
    ${careerDetails ? `<p><strong>Location:</strong> ${escapeHtml(careerDetails.location)}</p>
    <p><strong>Experience:</strong> ${escapeHtml(careerDetails.experience)}</p>
    <p><strong>Availability:</strong> ${escapeHtml(careerDetails.availability)}</p>
    <p><strong>Employment preference:</strong> ${escapeHtml(careerDetails.preference)}</p>
    <p><strong>Authorized to work in Canada:</strong> ${careerDetails.workAuthorization}</p>
    <p><strong>Driver's licence / transportation:</strong> ${careerDetails.driversLicence}</p>
    <p><strong>Own tools / safety equipment:</strong> ${careerDetails.ownTools}</p>
    <p><strong>Can travel across the GTA:</strong> ${careerDetails.canTravel}</p>` : ""}
    ${isCareerForm ? `<p><strong>Experience and introduction:</strong></p>
    <p>${safeValues.message.replace(/\n/g, "<br />")}</p>` : ""}
  `;

  try {
    await createTransporter().sendMail({
      to,
      from,
      replyTo: values.email,
      subject,
      text,
      html,
      attachments: validResume && resume instanceof File
        ? [{ filename: resume.name.replace(/[^a-zA-Z0-9._-]/g, "_"), content: Buffer.from(await resume.arrayBuffer()), contentType: resume.type }]
        : undefined,
    });
  } catch (error) {
    console.error("Contact form email failed:", error);

    if (error instanceof Error && error.message === "missing_email_config") {
      redirect(`${returnPath}?error=config`);
    }

    redirect(`${returnPath}?error=send`);
  }

  redirect(`${returnPath}?sent=1`);
}
