import { sendContactEmail } from "@/app/contact/actions";
import { SpamProtectionFields } from "@/components/spam-protection-fields";
import { services } from "@/data/services";

type ContactFormProps = {
  status?: "sent" | "error" | "config-error" | "postal-error";
};

const areaOptions = ["Kitchen", "Bathroom", "Basement", "Living room", "Bedroom", "Hallway & stairs", "Exterior", "Whole home"];
const propertyTypeOptions = ["Detached house", "Semi-detached", "Townhouse", "Condo", "Commercial"];
const projectSizeOptions = ["Under 200 sq ft", "200–500 sq ft", "500–1,000 sq ft", "Over 1,000 sq ft", "Not sure"];
const workNeededOptions = ["Demolition & removal", "Plumbing", "Electrical", "Flooring", "Tiling", "Painting", "Drywall & framing", "Structural changes", "Finishing & trim"];
const designOptions = ["Yes", "No", "Working on it"];
const permitOptions = ["Yes", "No", "Not sure"];
const startTimeOptions = ["As soon as possible", "Within 1 month", "In 1–3 months", "In 3–6 months", "Just getting estimates"];
const budgetOptions = ["Under $10,000", "$10,000–$25,000", "$25,000–$50,000", "$50,000–$100,000", "Over $100,000", "Not sure yet"];

const selectClass = "min-h-12 rounded-xl border border-[#dedbd5] px-4 text-base font-normal outline-none focus:border-[#F59D28]";
const optionLabelClass = "flex items-center gap-2 rounded-xl border border-[#dedbd5] px-3 py-2.5 text-sm font-normal text-[#161616]";
const questionClass = "text-sm font-semibold text-[#161616]";

export function ContactForm({ status }: ContactFormProps) {
  const reassuranceItems = [
    "Written scope before construction",
    "Transparent pricing conversation",
    "Professional advice before you commit",
    "Response within one business day when possible",
  ];

  return (
    <form className="relative grid gap-5 rounded-2xl border border-[#eee9e1] bg-white p-6 shadow-sm" action={sendContactEmail}>
      <SpamProtectionFields startedAt={Date.now().toString()} />
      {status === "sent" ? (
        <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-semibold text-green-800">
          Thank you! We received your request and we&apos;ll get back to you within one business day.
        </p>
      ) : null}
      {status === "error" ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          We could not send your request. Please try again or contact us directly by phone or email.
        </p>
      ) : null}
      {status === "postal-error" ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          That postal code is not a valid Ontario postal code. Please check it and try again — for example, M1T 1N9. We serve Ontario homes.
        </p>
      ) : null}
      {status === "config-error" ? (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800">
          Email settings are missing. Please configure SMTP values before using the contact form.
        </p>
      ) : null}
      <div className="rounded-2xl border border-[#eee9e1] bg-[#faf7f1] p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#b86f12]">Estimate request</p>
            <h2 className="mt-2 text-xl font-semibold text-[#161616]">Free estimate, no obligation.</h2>
          </div>
          <span className="inline-flex w-fit rounded-full border border-[#F59D28]/30 bg-white px-3 py-1 text-xs font-semibold text-[#b86f12]">
            Fast follow-up
          </span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {reassuranceItems.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded-full border border-[#eee9e1] bg-white px-4 py-3 text-sm font-semibold text-[#4c4842] shadow-sm">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#F59D28]/15 text-[#b86f12]" aria-hidden="true">
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current stroke-[2]">
                  <path d="m4 8 2.5 2.5L12 5" />
                </svg>
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Name
          <input name="name" required maxLength={80} autoComplete="name" className="min-h-12 rounded-xl border border-[#dedbd5] px-4 text-base font-normal outline-none focus:border-[#F59D28]" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Phone
          <input name="phone" type="tel" required maxLength={30} autoComplete="tel" className="min-h-12 rounded-xl border border-[#dedbd5] px-4 text-base font-normal outline-none focus:border-[#F59D28]" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="min-h-12 rounded-xl border border-[#dedbd5] px-4 text-base font-normal outline-none focus:border-[#F59D28]" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Postal code
          <input name="postalCode" required maxLength={7} autoComplete="postal-code" placeholder="e.g. M1T 1N9" pattern="[KLMNPklmnp][0-9][A-Za-z][ -]?[0-9][A-Za-z][0-9]" title="Enter a valid Ontario postal code (e.g. M1T 1N9)." className="min-h-12 rounded-xl border border-[#dedbd5] px-4 text-base font-normal outline-none focus:border-[#F59D28]" />
          <span className="text-sm font-normal leading-6 text-[#6f6a62]">Ontario addresses only.</span>
        </label>
      </div>
      <label className="grid gap-2 text-sm font-semibold text-[#161616]">
        Project type
        <select name="service" defaultValue="" className={selectClass}>
          <option value="">Select a project type (optional)</option>
          {[...services]
            .sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }))
            .map((service) => (
              <option key={service.slug} value={service.title}>{service.title}</option>
            ))}
          <option>Other</option>
        </select>
      </label>
      <div className="grid gap-2 border-t border-[#eee9e1] pt-5">
        <p className="text-base font-semibold text-[#161616]">About your project</p>
        <p className="text-sm leading-6 text-[#6f6a62]">Optional — answer what you can. Every answer helps us prepare your estimate.</p>
      </div>
      <div className="grid gap-3">
        <p className={questionClass}>Which areas are included?</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {areaOptions.map((option) => (
            <label key={option} className={optionLabelClass}>
              <input type="checkbox" name="areas" value={option} className="h-4 w-4 shrink-0 accent-[#F59D28]" />
              {option}
            </label>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Property type
          <select name="propertyType" defaultValue="" className={selectClass}>
            <option value="">Select (optional)</option>
            {propertyTypeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Approximate project area
          <select name="projectSize" defaultValue="" className={selectClass}>
            <option value="">Select (optional)</option>
            {projectSizeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid gap-3">
        <p className={questionClass}>What work is needed?</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {workNeededOptions.map((option) => (
            <label key={option} className={optionLabelClass}>
              <input type="checkbox" name="workNeeded" value={option} className="h-4 w-4 shrink-0 accent-[#F59D28]" />
              {option}
            </label>
          ))}
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-3">
          <p className={questionClass}>Do you have drawings or a design?</p>
          <div className="flex flex-wrap gap-2">
            {designOptions.map((option) => (
              <label key={option} className={optionLabelClass}>
                <input type="radio" name="hasDesign" value={option} className="h-4 w-4 shrink-0 accent-[#F59D28]" />
                {option}
              </label>
            ))}
          </div>
        </div>
        <div className="grid gap-3">
          <p className={questionClass}>Do you need help with permits?</p>
          <div className="flex flex-wrap gap-2">
            {permitOptions.map((option) => (
              <label key={option} className={optionLabelClass}>
                <input type="radio" name="permitHelp" value={option} className="h-4 w-4 shrink-0 accent-[#F59D28]" />
                {option}
              </label>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          When would you like to start?
          <select name="startTime" defaultValue="" className={selectClass}>
            <option value="">Select (optional)</option>
            {startTimeOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#161616]">
          Your budget range
          <select name="budgetRange" defaultValue="" className={selectClass}>
            <option value="">Select (optional)</option>
            {budgetOptions.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <button className="min-h-12 rounded-full bg-[#F59D28] px-6 font-semibold text-[#161616] transition hover:bg-[#e78f18]" type="submit">
        Get Free Estimate
      </button>
      <p className="text-center text-sm leading-6 text-[#6f6a62]">No obligation. We use your details only to respond to your renovation inquiry.</p>
    </form>
  );
}
