import { CREATIVE_SECTION } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function CreativeSection() {
  return (
    <section
      id="creative"
      className="grid grid-cols-1 lg:grid-cols-12 border-2 border-[#1D1B15] bg-[#F9F3E8]"
    >
      {/* Left 7 cols (~58.33%) */}
      <div className="lg:col-span-7 p-6 sm:p-8 border-b-2 lg:border-b-0 lg:border-r-2 border-[#1D1B15] flex flex-col justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
            {CREATIVE_SECTION.kicker}
          </span>
          <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.6px] sm:text-[36px] sm:leading-[40px] lg:text-[44px] lg:leading-[48px] lg:tracking-[-1.2px] font-extrabold uppercase text-[#1D1B15] text-balance">
            {CREATIVE_SECTION.headline}
          </h2>
        </div>

        <EditorialImage
          src={CREATIVE_SECTION.imageUrl}
          alt={CREATIVE_SECTION.imageAlt}
          fallbackLabel="AFLATOON THEATRE SOCIETY"
          className="w-full aspect-video object-cover border-2 border-[#1D1B15]"
        />

        <div className="flex flex-col gap-3 font-body text-[15px] leading-[24px] sm:text-[16px] sm:leading-[26px] font-normal text-[#1D1B15] text-pretty">
          <p>
            Beyond classrooms and campaign sheets, I explored performing, directing, and coordinating
            live productions from script to stage and streets—understanding audiences through the
            medium of <strong className="font-semibold">theatre, content, and film productions</strong>.
          </p>
          <p className="text-[#4D4351]">
            Extracurriculars like <strong className="font-semibold text-[#1D1B15]">public speaking</strong>,
            event coordination, and stage leadership built an independent mindset and practical
            communication skills beyond academics—qualities that directly help me connect with
            audiences and drive stronger marketing campaigns.
          </p>
        </div>
      </div>

      {/* Right 5 cols (~41.67%) */}
      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-4 bg-[#F3EDE2]">
        <div className="flex flex-col gap-3">
          {CREATIVE_SECTION.extracurriculars.map((item) => (
            <div
              key={item.id}
              className="p-4 bg-[#FFF9ED] border-2 border-[#1D1B15] flex flex-col gap-1"
            >
              <span className="font-mono text-[11px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#4E0078]">
                {item.category}
              </span>
              <h3 className="font-title text-[15px] leading-[21px] font-semibold text-[#1D1B15]">
                {item.title}
              </h3>
              <p className="font-body text-[13px] leading-[19px] text-[#4D4351]">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t-2 border-[#1D1B15] pt-4 flex flex-col gap-2.5">
          <span className="font-mono text-[11px] leading-[16px] tracking-[0.6px] font-bold uppercase text-[#B90C55]">
            Academics
          </span>
          <div className="flex flex-col gap-2">
            {CREATIVE_SECTION.academics.map((edu) => (
              <div
                key={edu.id}
                className="p-3 bg-[#FFF9ED] border border-[#1D1B15] flex flex-col gap-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] leading-[15px] tracking-[0.5px] font-semibold uppercase text-[#4E0078]">
                    {edu.level}
                  </span>
                  <span className="font-mono text-[11px] leading-[15px] text-[#4D4351]">
                    {edu.period}
                    {edu.highlight ? ` · ${edu.highlight}` : ''}
                  </span>
                </div>
                <h3 className="font-title text-[14px] leading-[20px] font-semibold text-[#1D1B15]">
                  {edu.degree}
                </h3>
                <p className="font-body text-[12px] leading-[18px] text-[#4D4351]">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
