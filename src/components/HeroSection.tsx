import { ArrowDown, Mail } from 'lucide-react';
import { SITE_INFO } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="grid grid-cols-1 lg:grid-cols-12 border-2 border-[#1D1B15] bg-[#F9F3E8]"
    >
      {/* Left 8 cols (~66.67%): Editorial introduction */}
      <div className="lg:col-span-8 p-6 sm:p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1D1B15] flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1D1B15] pb-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
              {SITE_INFO.editionLabel}
            </span>
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase px-2 py-1 bg-[#4E0078] text-white border border-[#1D1B15]">
              {SITE_INFO.categoryBadge}
            </span>
          </div>

          <h1 className="font-display text-[36px] leading-[38px] tracking-[-1.0px] sm:text-[48px] sm:leading-[50px] lg:text-[64px] lg:leading-[64px] lg:tracking-[-2.0px] font-black uppercase text-[#1D1B15] text-balance">
            {SITE_INFO.name}
          </h1>

          <p className="font-headline text-[16px] leading-[22px] sm:text-[20px] sm:leading-[26px] tracking-[-0.2px] font-bold uppercase text-[#4E0078]">
            {SITE_INFO.designation}
          </p>

          <p className="font-body text-[15px] leading-[24px] sm:text-[16px] sm:leading-[26px] font-normal text-[#1D1B15] max-w-prose text-pretty">
            {SITE_INFO.intro}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href="#reports"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#B90C55] text-white border-2 border-[#1D1B15] rounded-none shadow-[3px_3px_0px_#1D1B15] font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold hover:bg-[#4E0078] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
          >
            <span>View My Work</span>
            <ArrowDown className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>

          <a
            href={SITE_INFO.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FFF9ED] text-[#1D1B15] border-2 border-[#1D1B15] rounded-none font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold hover:bg-[#1D1B15] hover:text-[#FFF9ED] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
          >
            <span>Let&apos;s Connect</span>
            <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Right 4 cols (~33.33%): Portrait + editorial caption + motto */}
      <div className="lg:col-span-4 p-6 bg-[#F3EDE2] flex flex-col justify-between items-center gap-4">
        <div className="w-56 flex flex-col">
          <EditorialImage
            src={SITE_INFO.portraitUrl}
            alt={SITE_INFO.portraitAlt}
            fallbackLabel="HIMANSHU UPADHYAY"
            className="w-56 aspect-square object-cover object-top border-2 border-[#1D1B15]"
          />
        </div>

        <div className="w-full border-t-2 border-[#1D1B15] pt-2 flex items-center justify-between gap-2">
          <span className="font-headline text-[16px] leading-[22px] font-bold uppercase text-[#1D1B15]">
            {SITE_INFO.mottoLeft}
          </span>
          <span className="font-headline text-[16px] leading-[22px] font-bold uppercase text-[#B90C55]">
            {SITE_INFO.mottoRight}
          </span>
        </div>
      </div>
    </section>
  );
}
