import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { SocialIcon } from "@/components/social-icons";
import { footerNav, legalLinks, siteConfig, socialLinks } from "@/data/site";

export function Footer() {
  const credibilityItems = ["Licensed", "Insured", "WSIB Covered", "Written Estimates"];

  return (
    <footer className="border-t-4 border-[#F59D28] bg-[#171714] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.05fr_2.15fr]">
        <div className="max-w-md">
          <Link href="/" className="inline-flex" aria-label={`${siteConfig.name} home`}>
            <BrandLogo src={siteConfig.footerLogo} className="h-auto w-[240px] sm:w-[270px]" />
          </Link>
          <p className="mt-5 max-w-md leading-7 text-white/70">
            Premium renovation and property improvement services for homeowners across the Greater Toronto Area.
          </p>

          <div className="mt-6 flex flex-wrap gap-2" aria-label="Business credibility">
            {credibilityItems.map((item) => (
              <span key={item} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-white/70">
                {item}
              </span>
            ))}
          </div>

          <div className="mt-7 grid gap-5 text-sm text-white/70">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Office Address</h3>
              <address className="mt-2 not-italic leading-7">
                <a href={siteConfig.mapUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-[#F59D28]">
                  {siteConfig.address.street}
                  <br />
                  {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}
                </a>
              </address>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Contact</h3>
              <div className="mt-2 space-y-2">
                <p>
                  <a href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`} className="transition hover:text-[#F59D28]">
                    {siteConfig.phone}
                  </a>
                </p>
                {siteConfig.emails.map((email) => (
                  <p key={email}>
                    <a href={`mailto:${email}`} className="transition hover:text-[#F59D28]">
                      {email}
                    </a>
                  </p>
                ))}
                <p>
                  <a href={siteConfig.url} className="transition hover:text-[#F59D28]">
                    {siteConfig.displayUrl}
                  </a>
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Business Hours</h3>
              <ul className="mt-2 space-y-1 leading-7">
                {siteConfig.hours.map((hour) => (
                  <li key={hour}>{hour}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-3" aria-label="Social media links">
            {socialLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`McAze on ${item.label}`}
                title={item.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 transition hover:border-[#F59D28]/60 hover:bg-[#F59D28] hover:text-[#161616] focus:outline-none focus:ring-2 focus:ring-[#F59D28] focus:ring-offset-2 focus:ring-offset-[#161616]"
              >
                <SocialIcon icon={item.icon} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[0.9fr_1.7fr_0.9fr]">
          {footerNav.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-white/55">{group.title}</h3>
              <ul className={group.title === "Services" ? "mt-5 grid gap-3 sm:grid-cols-2" : "mt-5 space-y-3"}>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-white/75 transition hover:text-[#F59D28]">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 text-sm text-white/55 lg:flex-row lg:items-center lg:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <nav aria-label="Footer legal links">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-[#F59D28]">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
