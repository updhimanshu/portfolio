import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandsSection } from './components/BrandsSection';
import { ReportsSection } from './components/ReportsSection';
import { InstagramSection } from './components/InstagramSection';
import { CreativeSection } from './components/CreativeSection';
import { SkillsSection } from './components/SkillsSection';
import { Footer } from './components/Footer';
import { DossierModal, DossierPreview } from './components/DossierModal';
import { BrandItem, ReportItem } from './data/portfolioData';

export default function App() {
  const [activeDossier, setActiveDossier] = useState<DossierPreview | null>(null);

  const handleOpenReportPlaceholder = (report: ReportItem) => {
    setActiveDossier({
      kicker: report.code,
      title: report.title,
      description: report.description,
      bullets: report.highlights,
      placeholderId: report.url,
      documentUrl: report.url.startsWith('#replace-with-') ? undefined : report.url,
      detailedReport: report.detailedReport,
    });
  };

  const handleOpenBrandPlaceholder = (brand: BrandItem) => {
    setActiveDossier({
      kicker: brand.category,
      title: `${brand.name} — Official Website`,
      description: brand.focus,
      placeholderId: brand.websiteUrl,
    });
  };

  return (
    <div className="min-h-screen bg-[#FFF9ED] text-[#1D1B15] font-body">
      <Navbar />

      <main className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10 lg:gap-12 py-6 lg:py-8">
        <HeroSection />
        <ReportsSection onSelectPlaceholderReport={handleOpenReportPlaceholder} />
        <BrandsSection onSelectPlaceholderBrand={handleOpenBrandPlaceholder} />
        <InstagramSection />
        <CreativeSection />
        <SkillsSection />
      </main>

      <Footer />

      <DossierModal
        dossier={activeDossier}
        onClose={() => setActiveDossier(null)}
      />
    </div>
  );
}
