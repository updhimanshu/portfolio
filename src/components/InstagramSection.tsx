import { ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

export function InstagramSection() {
  return (
    <section id="instagram" className="flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b-2 border-[#1D1B15] pb-4 gap-3 lg:gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55]">
            03 · SOCIAL &amp; CREATOR REELS
          </span>
          <h2 className="font-headline text-[28px] leading-[32px] tracking-[-0.6px] sm:text-[36px] sm:leading-[40px] lg:text-[44px] lg:leading-[48px] lg:tracking-[-1.2px] font-extrabold uppercase text-[#1D1B15]">
            Instagram Content
          </h2>
        </div>
        <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium text-[#4D4351] uppercase">
          04 CAMPAIGN REELS · CLICK TO WATCH
        </span>
      </div>

      {/* 4 cards in 1 horizontal row on desktop, 2 columns on tablet, 1 on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {INSTAGRAM_POSTS.map((post) => (
          <a
            key={post.id}
            id={post.id}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group h-full flex flex-col justify-between p-4 bg-[#F9F3E8] border-2 border-[#1D1B15] shadow-[3px_3px_0px_#1D1B15] hover:bg-[#4E0078] hover:text-white transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
          >
            <div className="flex flex-col gap-2.5">
              <EditorialImage
                src={post.imageUrl}
                alt={post.imageAlt}
                fallbackLabel={post.reelTag}
                className="w-full aspect-square object-cover border border-[#1D1B15]"
              />
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#B90C55] group-hover:text-white transition-colors duration-100">
                {post.reelTag}
              </span>
              <h3 className="font-title text-[16px] leading-[22px] font-semibold">
                {post.title}
              </h3>
              {post.description && (
                <p className="font-body text-[13px] leading-[20px] text-[#4D4351] group-hover:text-white/90 transition-colors duration-100">
                  {post.description}
                </p>
              )}
            </div>

            <div className="pt-2.5 mt-3 border-t border-[#1D1B15] group-hover:border-white/40 flex items-center justify-between">
              <span className="font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase">
                Watch on Instagram
              </span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
