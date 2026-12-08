import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, SITE_INFO } from '../data/portfolioData';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFF9ED] border-b-2 border-[#1D1B15]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4 lg:gap-6">
        <a
          href="#home"
          onClick={handleNavClick}
          className="font-headline text-[18px] sm:text-[20px] leading-[26px] font-bold tracking-[-0.2px] uppercase text-[#1D1B15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
        >
          {SITE_INFO.masthead}
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-3.5 xl:gap-6"
        >
          {NAV_ITEMS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              className={`font-mono text-[11px] xl:text-[12px] leading-[16px] tracking-[0.5px] xl:tracking-[0.6px] font-medium uppercase whitespace-nowrap shrink-0 transition-colors duration-100 hover:text-[#B90C55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078] ${
                idx === 0 ? 'text-[#1D1B15]' : 'text-[#4D4351]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE_INFO.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 bg-[#4E0078] text-white border-2 border-[#1D1B15] rounded-none shadow-[2px_2px_0px_#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase whitespace-nowrap shrink-0 hover:bg-[#B90C55] transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation-drawer"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-[#F9F3E8] text-[#1D1B15] border-2 border-[#1D1B15] shadow-[2px_2px_0px_#1D1B15] hover:bg-[#4E0078] hover:text-white transition-colors duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E0078]"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t-2 border-[#1D1B15] bg-[#F9F3E8] px-4 sm:px-6 py-4 flex flex-col gap-3"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="py-2 px-3 border border-[#1D1B15] bg-[#FFF9ED] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase text-[#1D1B15] hover:bg-[#EDDEEF] hover:text-[#B90C55] transition-colors duration-100"
            >
              {item.label}
            </a>
          ))}
          <a
            href={SITE_INFO.gmailComposeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
            className="mt-1 py-2.5 px-4 text-center bg-[#4E0078] text-white border-2 border-[#1D1B15] shadow-[2px_2px_0px_#1D1B15] font-mono text-[12px] leading-[16px] tracking-[0.6px] font-medium uppercase hover:bg-[#B90C55] transition-colors duration-100"
          >
            Contact
          </a>
        </nav>
      )}
    </header>
  );
}
