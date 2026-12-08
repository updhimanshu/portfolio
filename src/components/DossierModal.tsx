import { useEffect, useState } from 'react';
import { X, FileText, Mail, ArrowUpRight, FileSpreadsheet } from 'lucide-react';
import { DetailedReportData, SITE_INFO } from '../data/portfolioData';

export interface DossierPreview {
  kicker: string;
  title: string;
  description: string;
  bullets?: string[];
  placeholderId: string;
  documentUrl?: string;
  detailedReport?: DetailedReportData;
}

interface DossierModalProps {
  dossier: DossierPreview | null;
  onClose: () => void;
}

export function DossierModal({ dossier, onClose }: DossierModalProps) {
  const [creatorLinkNotice, setCreatorLinkNotice] = useState<string | null>(null);

  useEffect(() => {
    setCreatorLinkNotice(null);
  }, [dossier]);

  useEffect(() => {
    if (!dossier) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dossier, onClose]);

  if (!dossier) return null;

  const hasLiveDocument = Boolean(dossier.documentUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1B15]/70"
      onClick={onClose}
    >
      <div
        className={`w-full ${
          dossier.detailedReport ? 'max-w-3xl' : 'max-w-xl'
        } max-h-[90vh] overflow-y-auto bg-[#FFF9ED] border-2 border-[#1D1B15] shadow-[6px_6px_0px_#1D1B15] p-6 sm:p-8 flex flex-col gap-5`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#1D1B15] pb-3">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
              {dossier.kicker}
            </span>
            <h3
              id="dossier-modal-title"
              className="font-headline text-[20px] sm:text-[22px] leading-[26px] sm:leading-[28px] font-bold text-[#1D1B15]"
            >
              {dossier.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier preview"
            className="w-9 h-9 inline-flex items-center justify-center border-2 border-[#1D1B15] bg-[#F9F3E8] text-[#1D1B15] hover:bg-[#B90C55] hover:text-white transition-colors duration-100 shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <p className="font-body text-[15px] leading-[24px] text-[#1D1B15]">
          {dossier.description}
        </p>

        {dossier.bullets && dossier.bullets.length > 0 && (
          <div className="p-4 bg-[#F9F3E8] border border-[#1D1B15] flex flex-col gap-2">
            <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#4E0078]">
              Dossier Summary
            </span>
            <ul className="flex flex-col gap-1.5 font-body text-[14px] leading-[22px] text-[#4D4351] list-disc pl-5">
              {dossier.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        )}

        {dossier.detailedReport && (
          <div className="flex flex-col gap-4">
            <div className="p-4 bg-[#F9F3E8] border-2 border-[#1D1B15] flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1D1B15] pb-2">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
                  Overall Campaign Performance
                </span>
                <span className="font-mono text-[11px] leading-[16px] uppercase text-[#4D4351]">
                  {dossier.detailedReport.subtitle}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {dossier.detailedReport.overallMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="p-3 bg-[#FFF9ED] border border-[#1D1B15] flex flex-col gap-0.5"
                  >
                    <span className="font-mono text-[11px] leading-[14px] uppercase text-[#4D4351]">
                      {metric.label}
                    </span>
                    <span className="font-mono tabular-nums text-[18px] leading-[24px] font-bold text-[#4E0078]">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {dossier.detailedReport.creators.length > 0 && (
              <div className="border-2 border-[#1D1B15] bg-[#FFF9ED] overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#4E0078] text-white border-b-2 border-[#1D1B15]">
                      <th className="p-2.5 font-mono text-[11px] uppercase whitespace-nowrap">
                        {dossier.detailedReport.tableColumnLabel || 'Creator'}
                      </th>
                      {dossier.detailedReport.platform === 'linkedin' ? (
                        <>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Impressions</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Reach</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Video Views</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Likes</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Comments</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Repost</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Saves</th>
                        </>
                      ) : (
                        <>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Views</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Reach</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Likes</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Comments</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Shares</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Repost</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Saves</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">Engagement</th>
                          <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">ER%</th>
                          {dossier.detailedReport.creators.some((c) => Boolean(c.cpv)) && (
                            <th className="p-2.5 font-mono text-[11px] uppercase text-right whitespace-nowrap">CPV</th>
                          )}
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {dossier.detailedReport.creators.map((creator, index) => (
                      <tr
                        key={creator.name}
                        className={`border-b border-[#D0C2D3] last:border-b-0 ${
                          index % 2 === 1 ? 'bg-[#F9F3E8]' : 'bg-[#FFF9ED]'
                        }`}
                      >
                        <td className="p-2.5 font-body text-[13px] font-semibold text-[#1D1B15] whitespace-nowrap">
                          {creator.reelUrl ? (
                            <a
                              href={creator.reelUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => {
                                if (creator.reelUrl?.startsWith('#replace-with-')) {
                                  e.preventDefault();
                                  setCreatorLinkNotice(
                                    `${creator.name} link is ready to be connected (${creator.reelUrl}).`
                                  );
                                }
                              }}
                              title={
                                dossier.detailedReport?.platform === 'linkedin'
                                  ? `Open ${creator.name}'s LinkedIn post`
                                  : `Open ${creator.name}'s Instagram Reel`
                              }
                              className="inline-flex items-center gap-1 text-[#4E0078] hover:text-[#B90C55] underline underline-offset-2 transition-colors duration-100"
                            >
                              <span>{creator.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </a>
                          ) : (
                            creator.name
                          )}
                        </td>
                        {dossier.detailedReport?.platform === 'linkedin' ? (
                          <>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] font-bold text-right text-[#4E0078]">
                              {creator.impressions || '—'}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.reach}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] font-bold text-right text-[#B90C55]">
                              {creator.views}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.likes}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.comments}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.reposts}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.saves}
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.views}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.reach}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.likes}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.comments}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.shares}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.reposts}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] text-right text-[#1D1B15]">
                              {creator.saves}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] font-bold text-right text-[#4E0078]">
                              {creator.engagement}
                            </td>
                            <td className="p-2.5 font-mono tabular-nums text-[12px] font-bold text-right text-[#B90C55]">
                              {creator.er}
                            </td>
                            {dossier.detailedReport?.creators.some((c) => Boolean(c.cpv)) && (
                              <td className="p-2.5 font-mono tabular-nums text-[12px] font-bold text-right text-[#1D1B15]">
                                {creator.cpv || '—'}
                              </td>
                            )}
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {dossier.detailedReport.learning && (
              <div className="p-4 bg-[#F9F3E8] border-2 border-[#1D1B15] flex flex-col gap-1.5">
                <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#4E0078]">
                  Key Campaign Learning
                </span>
                <p className="font-body text-[14px] leading-[22px] text-[#1D1B15]">
                  {dossier.detailedReport.learning}
                </p>
              </div>
            )}

            {creatorLinkNotice && (
              <div className="p-3 bg-[#F3EDE2] border border-[#1D1B15] font-body text-[13px] leading-[20px] text-[#4D4351]">
                {creatorLinkNotice} Share the live Instagram Reel URL in chat to connect it directly.
              </div>
            )}

            {dossier.detailedReport.spreadsheet && (
              <div className="p-4 bg-[#F9F3E8] border-2 border-[#1D1B15] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <FileSpreadsheet className="w-5 h-5 text-[#B90C55] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#1D1B15]">
                      Platform Performance Spreadsheet
                    </span>
                    <p className="font-body text-[13px] leading-[20px] text-[#4D4351]">
                      {dossier.detailedReport.spreadsheet.description}
                    </p>
                  </div>
                </div>
                <a
                  href={dossier.detailedReport.spreadsheet.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#B90C55] text-white border-2 border-[#1D1B15] shadow-[2px_2px_0px_#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase whitespace-nowrap shrink-0 hover:bg-[#4E0078] transition-colors duration-100"
                >
                  <span>{dossier.detailedReport.spreadsheet.label}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        )}

        {!hasLiveDocument && (
          <div className="p-3.5 bg-[#F3EDE2] border border-[#1D1B15] flex items-start gap-3">
            <FileText className="w-5 h-5 text-[#4E0078] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#1D1B15]">
                External Document Placeholder
              </span>
              <p className="font-body text-[13px] leading-[20px] text-[#4D4351]">
                Link slot <code className="font-mono text-[12px] text-[#B90C55]">{dossier.placeholderId}</code> is ready for a Google Drive, PDF, or presentation URL. You can also request the full deck directly via email.
              </p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#D0C2D3]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-[#FFF9ED] text-[#1D1B15] border-2 border-[#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#1D1B15] hover:text-[#FFF9ED] transition-colors duration-100"
          >
            Close
          </button>

          {hasLiveDocument ? (
            <a
              href={dossier.documentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#4E0078] text-white border-2 border-[#1D1B15] shadow-[2px_2px_0px_#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#B90C55] transition-colors duration-100"
            >
              <span>View Full Report</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          ) : (
            <a
              href={SITE_INFO.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#4E0078] text-white border-2 border-[#1D1B15] shadow-[2px_2px_0px_#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#B90C55] transition-colors duration-100"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Request Full Deck</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
