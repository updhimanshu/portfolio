import { SKILL_GROUPS, TOOLS } from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="flex flex-col gap-6">
      <div className="border-b-2 border-[#1D1B15] pb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.6px] sm:text-[36px] sm:leading-[40px] lg:text-[44px] lg:leading-[48px] lg:tracking-[-1.2px] font-extrabold uppercase text-[#1D1B15]">
          Skills &amp; Expertise
        </h2>
        <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
          05 · CAPABILITIES
        </span>
      </div>

      {/* 4 equal-width skill cards on desktop, 2 on tablet, 1 on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {SKILL_GROUPS.map((group) => {
          const headingColor =
            group.accent === 'purple' ? 'text-[#4E0078]' : 'text-[#B90C55]';

          return (
            <div
              key={group.id}
              className="p-6 bg-[#F9F3E8] border-2 border-[#1D1B15] flex flex-col gap-3"
            >
              <h3
                className={`font-title text-[16px] leading-[22px] font-semibold uppercase ${headingColor} border-b border-[#1D1B15] pb-1.5`}
              >
                {group.title}
              </h3>
              <ul className="flex flex-col gap-1.5 font-body text-[14px] leading-[22px] font-normal text-[#1D1B15]">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Compact Tools segment */}
      <div className="p-5 bg-[#F3EDE2] border-2 border-[#1D1B15] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-bold uppercase text-[#4E0078] shrink-0">
          Tools &amp; Stack
        </span>
        <div className="flex flex-wrap items-center gap-2.5">
          {TOOLS.map((tool) => (
            <span
              key={tool}
              className="px-3 py-1.5 bg-[#FFF9ED] border border-[#1D1B15] font-mono text-[12px] leading-[16px] font-medium text-[#1D1B15]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
