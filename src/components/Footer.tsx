import { SITE_INFO } from '../data/portfolioData';

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t-2 border-[#1D1B15] bg-[#F9F3E8] mt-8"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold uppercase text-[#1D1B15]">
            {SITE_INFO.name}
          </span>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium text-[#4D4351]">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="hover:text-[#B90C55] transition-colors duration-100"
            >
              {SITE_INFO.email}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B90C55] transition-colors duration-100"
            >
              {SITE_INFO.whatsappNumber}
            </a>
            <span aria-hidden="true">·</span>
            <span>{SITE_INFO.location}</span>
          </div>
        </div>

        <div className="flex flex-col sm:items-end gap-2">
          <span className="font-mono text-[11px] leading-[16px] tracking-[0.6px] font-bold uppercase text-[#B90C55]">
            Let&apos;s Connect
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_INFO.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#B90C55] text-white border-2 border-[#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#4E0078] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
            >
              Gmail
            </a>
            <a
              href={SITE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#4E0078] text-white border-2 border-[#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#B90C55] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
            >
              WhatsApp
            </a>
            <a
              href={SITE_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#FFF9ED] text-[#1D1B15] border-2 border-[#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#1D1B15] hover:text-[#FFF9ED] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
