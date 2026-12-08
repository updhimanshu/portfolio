import { MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { REPORTS, ReportItem } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface ReportsSectionProps {
  onSelectPlaceholderReport: (report: ReportItem) => void;
}

export function ReportsSection({ onSelectPlaceholderReport }: ReportsSectionProps) {
  const handleReportClick = (event: MouseEvent<HTMLAnchorElement>, report: ReportItem) => {
    if (report.detailedReport || report.url.startsWith('#replace-with-')) {
      event.preventDefault();
      onSelectPlaceholderReport(report);
    }
  };

  return (
    <section id="reports" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#1D1B15] pb-4 gap-3 lg:gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
            01 · CASE-STUDY ARCHIVE (04 REPORTS)
          </span>
          <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.6px] sm:text-[36px] sm:leading-[40px] lg:text-[44px] lg:leading-[48px] lg:tracking-[-1.2px] font-extrabold uppercase text-[#1D1B15]">
            Reports &amp; Campaigns
          </h2>
        </div>
        <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium text-[#4D4351] uppercase">
          CLICK ANY DOSSIER TO OPEN
        </span>
      </div>

      {/* 2x2 Grid of 4 Reports */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {REPORTS.map((report) => (
          <a
            key={report.id}
            id={report.id}
            href={report.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => handleReportClick(e, report)}
            className="group h-full flex flex-col justify-between bg-[#F9F3E8] border-2 border-[#1D1B15] shadow-[3px_3px_0px_#1D1B15] hover:bg-[#EDDEEF] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 h-full">
              <div
                className={`sm:col-span-5 border-b-2 sm:border-b-0 sm:border-r-2 border-[#1D1B15] ${
                  report.imageFit === 'contain'
                    ? 'bg-white flex items-center justify-center p-4 sm:p-5'
                    : ''
                }`}
              >
                <EditorialImage
                  src={report.imageUrl}
                  alt={report.imageAlt}
                  fallbackLabel={report.brand}
                  className={
                    report.imageFit === 'contain'
                      ? 'w-full h-40 sm:h-full max-h-52 object-contain'
                      : 'w-full h-48 sm:h-full object-cover'
                  }
                />
              </div>

              <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
                    {report.code}
                  </span>
                  <h3 className="font-headline text-[20px] leading-[26px] sm:text-[24px] sm:leading-[30px] tracking-[-0.3px] font-bold text-[#1D1B15]">
                    {report.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] font-normal text-[#4D4351]">
                    {report.description}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-[#1D1B15] flex items-center justify-between">
                  <span className="font-label text-[14px] leading-[20px] tracking-[0.2px] font-semibold text-[#4E0078] group-hover:text-[#B90C55] transition-colors duration-100">
                    View Report
                  </span>
                  <ArrowUpRight
                    className="w-[18px] h-[18px] text-[#4E0078] group-hover:text-[#B90C55] transition-colors duration-100"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
