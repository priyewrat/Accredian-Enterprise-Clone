import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ClientLogos } from './components/ClientLogos';
import { CoreSolutions } from './components/CoreSolutions';
import { ProgramCatalog } from './components/ProgramCatalog';
import { RoiCalculator } from './components/RoiCalculator';
import { PlatformPreview } from './components/PlatformPreview';
import { CaseStudies } from './components/CaseStudies';
import { FaqSection } from './components/FaqSection';
import { LeadSection } from './components/LeadSection';
import { Footer } from './components/Footer';
import { LeadCaptureModal } from './components/LeadCaptureModal';
import { AdminLeadsDrawer } from './components/AdminLeadsDrawer';

export default function App() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [leadsDrawerOpen, setLeadsDrawerOpen] = useState(false);
  const [prefilledProgram, setPrefilledProgram] = useState<string | undefined>(undefined);
  const [prefilledTeamSize, setPrefilledTeamSize] = useState<number | undefined>(undefined);
  const [prefilledRoiSavings, setPrefilledRoiSavings] = useState<number | undefined>(undefined);
  const [leadsCount, setLeadsCount] = useState<number>(0);

  // Fetch initial lead count from API
  const refreshLeadCount = async () => {
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const data = await res.json();
        setLeadsCount(data.count || (data.leads ? data.leads.length : 0));
      }
    } catch (e) {
      console.error('Error fetching lead count:', e);
    }
  };

  useEffect(() => {
    refreshLeadCount();
  }, []);

  const handleOpenDemoModal = (program?: string, teamSize?: number, savings?: number) => {
    setPrefilledProgram(program);
    setPrefilledTeamSize(teamSize);
    setPrefilledRoiSavings(savings);
    setDemoModalOpen(true);
  };

  const handleExplorePrograms = () => {
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <Header
        onRequestDemo={() => handleOpenDemoModal()}
        onOpenLeadsDrawer={() => setLeadsDrawerOpen(true)}
        leadsCount={leadsCount}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onRequestDemo={() => handleOpenDemoModal()}
          onExplorePrograms={handleExplorePrograms}
        />

        {/* Client Logos / Trust Badges */}
        <ClientLogos />

        {/* Core Solutions / 4 Pillars */}
        <CoreSolutions
          onRequestDemo={() => handleOpenDemoModal()}
        />

        {/* Interactive Program Catalog */}
        <ProgramCatalog
          onSelectProgramForDemo={(progTitle) => handleOpenDemoModal(progTitle)}
        />

        {/* Interactive ROI Calculator */}
        <RoiCalculator
          onRequestDemoWithRoi={(teamSize, savings) =>
            handleOpenDemoModal('Enterprise AI Strategy & Upskilling', teamSize, savings)
          }
        />

        {/* LXP Platform Preview */}
        <PlatformPreview
          onRequestDemo={() => handleOpenDemoModal()}
        />

        {/* Case Studies & Testimonials */}
        <CaseStudies
          onRequestDemo={() => handleOpenDemoModal()}
        />

        {/* FAQs */}
        <FaqSection />

        {/* Bottom Lead Capture Section */}
        <LeadSection
          onLeadSubmitted={refreshLeadCount}
        />
      </main>

      {/* Footer */}
      <Footer
        onRequestDemo={() => handleOpenDemoModal()}
      />

      {/* Lead Capture Popup Modal */}
      <LeadCaptureModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        prefilledProgram={prefilledProgram}
        prefilledTeamSize={prefilledTeamSize}
        prefilledRoiSavings={prefilledRoiSavings}
        onLeadSubmitted={() => {
          refreshLeadCount();
        }}
      />

      {/* Admin Leads Inspector Drawer */}
      <AdminLeadsDrawer
        isOpen={leadsDrawerOpen}
        onClose={() => setLeadsDrawerOpen(false)}
        onLeadsUpdated={(count) => setLeadsCount(count)}
      />
    </div>
  );
}
