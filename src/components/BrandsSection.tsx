import { MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRANDS, BrandItem } from '../data/portfolioData';

interface BrandsSectionProps {
  onSelectPlaceholderBrand: (brand: BrandItem) => void;
}

function BrandCard({
  brand,
  onSelectPlaceholderBrand,
}: {
  brand: BrandItem;
  onSelectPlaceholderBrand: (brand: BrandItem) => void;
}) {
  const badgeClasses =
    brand.accent === 'purple'
      ? 'bg-[#4E0078] text-white hover:bg-[#B90C55]'
      : 'bg-[#B90C55] text-white hover:bg-[#4E0078]';

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (brand.websiteUrl.startsWith('#replace-with-')) {
      event.preventDefault();
      onSelectPlaceholderBrand(brand);
    }
  };

  return (
    <article className="h-full flex flex-col justify-between gap-4 p-6 bg-[#F9F3E8] border-2 border-[#1D1B15] shadow-[3px_3px_0px_#1D1B15]">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3 border-b border-[#1D1B15] pb-2.5">
          <a
            href={brand.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleBrandClick}
            title={`Visit ${brand.name} website`}
            aria-label={`Visit ${brand.name} official website`}
            className={`group/brand inline-flex items-center gap-1.5 px-4 py-1 ${badgeClasses} border border-[#1D1B15] font-headline text-[20px] leading-[26px] tracking-[-0.2px] font-bold uppercase whitespace-nowrap transition-all duration-100 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_#1D1B15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]`}
          >
            <span>{brand.name}</span>
            <ArrowUpRight
              className="w-4 h-4 opacity-75 group-hover/brand:opacity-100 transition-opacity duration-100"
              aria-hidden="true"
            />
          </a>
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium text-[#4D4351] uppercase text-right">
            {brand.category}
          </span>
        </div>

        <p className="font-body text-[14px] leading-[22px] font-normal text-[#1D1B15] text-pretty">
          {brand.description.map((segment, index) =>
            segment.bold ? (
              <strong key={index} className="font-semibold">
                {segment.text}
              </strong>
            ) : (
              <span key={index}>{segment.text}</span>
            )
          )}
        </p>
      </div>

      <div className="pt-2.5 border-t border-[#D0C2D3] flex flex-col gap-1">
        <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
          Focus
        </span>
        <p className="font-body text-[14px] leading-[22px] font-normal text-[#4D4351]">
          {brand.focus}
        </p>
      </div>
    </article>
  );
}

export function BrandsSection({ onSelectPlaceholderBrand }: BrandsSectionProps) {
  return (
    <section id="brands" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#1D1B15] pb-4 gap-4 lg:gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
            02 · SELECTED COLLABORATIONS
          </span>
          <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.6px] sm:text-[36px] sm:leading-[40px] lg:text-[44px] lg:leading-[48px] lg:tracking-[-1.2px] font-extrabold uppercase text-[#1D1B15]">
            Brands
          </h2>
        </div>
        <p className="font-body text-[14px] leading-[22px] font-normal text-[#4D4351] max-w-md text-pretty">
          Understanding the audience is the real game—designing tailored content across Tier 1 metros like Delhi and Mumbai as well as Tier 2 &amp; 3 markets.
        </p>
      </div>

      {/* Unified responsive grid: 3 columns on desktop (2 rows), 2 columns on tablet (3 rows), 1 column on mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {BRANDS.map((brand) => (
          <BrandCard
            key={brand.id}
            brand={brand}
            onSelectPlaceholderBrand={onSelectPlaceholderBrand}
          />
        ))}
      </div>
    </section>
  );
}
