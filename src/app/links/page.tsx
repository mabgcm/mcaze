import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { Container, Section } from "@/components/section";
import { SocialIcon } from "@/components/social-icons";
import { googleReviewSummary, siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "McAze Links",
  description:
    "All McAze Renovation links in one place — Instagram, Facebook, YouTube, TikTok, X, Google reviews, and a free renovation estimate.",
  path: "/links",
});

const socials = [
  { label: "Instagram", handle: "@mc_aze_2020", href: siteConfig.social.instagram, icon: "instagram" as const },
  { label: "Facebook", handle: "McAze Renovation", href: siteConfig.social.facebook, icon: "facebook" as const },
  { label: "YouTube", handle: "@mcaze_2020", href: siteConfig.social.youtube, icon: "youtube" as const },
  { label: "TikTok", handle: "@mcaze.industryhom", href: siteConfig.social.tiktok, icon: "tiktok" as const },
  { label: "X", handle: "@mcaze2020", href: siteConfig.social.x, icon: "x" as const },
];

const whatsappHref = `https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 fill-none stroke-current stroke-2">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 fill-[#F59D28]">
      <path d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3 1.1-6.5L2.6 9.3l6.5-.9L12 2.5Z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 fill-none stroke-current stroke-[1.8]">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
    </svg>
  );
}

export default function LinksPage() {
  return (
    <Section className="bg-[#faf7f1]">
      <Container className="max-w-xl">
        <div className="flex flex-col items-center text-center">
          <BrandLogo priority className="h-auto w-[220px] sm:w-[260px]" />
          <h1 className="display-title mt-6 text-3xl text-[#171714] sm:text-4xl">McAze Renovations</h1>
          <p className="mt-3 max-w-md text-base leading-7 text-[#5d5a55]">
            Renovation and construction services across the Greater Toronto Area. Licensed, insured, and WSIB covered.
          </p>
          <p className="mt-3 text-sm font-semibold text-[#171714]">
            {googleReviewSummary.rating} ★ · {googleReviewSummary.reviewCount} Google reviews
          </p>
        </div>

        <div className="mt-10">
          <p className="eyebrow-rule mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a95e08]">Follow McAze</p>
          <div className="grid gap-3">
            {socials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-[#eee9e1] bg-white p-4 text-[#171714] shadow-sm transition hover:-translate-y-0.5 hover:border-[#F59D28] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F59D28]"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#faf7f1] text-[#b86f12]">
                  <SocialIcon icon={item.icon} className="h-6 w-6" />
                </span>
                <span className="min-w-0 flex-1 text-left">
                  <span className="block text-base font-semibold">{item.label}</span>
                  <span className="block truncate text-sm text-[#5d5a55]">{item.handle}</span>
                </span>
                <ArrowIcon />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <p className="eyebrow-rule mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#a95e08]">Get in touch</p>
          <div className="grid gap-3">
            <Link
              href="/contact"
              className="flex items-center gap-4 rounded-2xl bg-[#171714] p-4 text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#000000] focus:outline-none focus:ring-2 focus:ring-[#F59D28]"
            >
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-base font-semibold">Request a Free Estimate</span>
                <span className="block text-sm text-white/70">Written scope before construction</span>
              </span>
              <ArrowIcon />
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-[#eee9e1] bg-white p-4 text-[#171714] shadow-sm transition hover:-translate-y-0.5 hover:border-[#25D366] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#25D366]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#faf7f1] text-[#25D366]">
                <SocialIcon icon="whatsapp" className="h-6 w-6" />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-base font-semibold">Chat on WhatsApp</span>
                <span className="block text-sm text-[#5d5a55]">{siteConfig.whatsapp}</span>
              </span>
              <ArrowIcon />
            </a>
            <a
              href={siteConfig.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-[#eee9e1] bg-white p-4 text-[#171714] shadow-sm transition hover:-translate-y-0.5 hover:border-[#F59D28] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F59D28]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#faf7f1]">
                <StarIcon />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-base font-semibold">Google Reviews</span>
                <span className="block text-sm text-[#5d5a55]">
                  {googleReviewSummary.rating} out of 5 · {googleReviewSummary.reviewCount} reviews
                </span>
              </span>
              <ArrowIcon />
            </a>
            <Link
              href="/"
              className="flex items-center gap-4 rounded-2xl border border-[#eee9e1] bg-white p-4 text-[#171714] shadow-sm transition hover:-translate-y-0.5 hover:border-[#F59D28] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F59D28]"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#faf7f1] text-[#b86f12]">
                <GlobeIcon />
              </span>
              <span className="min-w-0 flex-1 text-left">
                <span className="block text-base font-semibold">Visit Our Website</span>
                <span className="block text-sm text-[#5d5a55]">{siteConfig.displayUrl}</span>
              </span>
              <ArrowIcon />
            </Link>
          </div>
        </div>

        <p className="mt-10 text-center text-sm leading-6 text-[#5d5a55]">
          {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.region}{" "}
          {siteConfig.address.postalCode} · {siteConfig.phone}
        </p>
      </Container>
    </Section>
  );
}
