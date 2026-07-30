import React, { useState } from 'react';
import { Menu, X, Shield, ArrowRight, Database, ChevronDown, Sparkles } from 'lucide-react';

interface HeaderProps {
  onRequestDemo: () => void;
  onOpenLeadsDrawer: () => void;
  leadsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onRequestDemo,
  onOpenLeadsDrawer,
  leadsCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs transition-all">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-indigo-900 text-white text-xs py-2 px-4 text-center font-medium flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1 bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full border border-blue-400/30 text-[11px] font-semibold">
          <Sparkles className="w-3 h-3 text-blue-400" /> NEW
        </span>
        <span>2026 Enterprise Generative AI & LLM Upskilling Report Released</span>
        <button
          onClick={onRequestDemo}
          className="underline hover:text-blue-300 ml-1 font-semibold transition-colors cursor-pointer"
        >
          Get Free Copy &rarr;
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 lg:mr-8">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900 flex items-center gap-1.5">
                Accredian
              </span>
              <span className="text-[10px] font-bold tracking-widest text-blue-600 uppercase -mt-1">
                Enterprise
              </span>
            </div>
          </a>

          <span className="hidden md:inline-block h-6 w-px bg-slate-200 mx-2" />
          <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
            <Shield className="w-3.5 h-3.5 text-emerald-600" /> B2B Workforce Upskilling
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-700">
          <div className="relative">
            <button
              onClick={() => setSolutionsDropdownOpen(!solutionsDropdownOpen)}
              onMouseEnter={() => setSolutionsDropdownOpen(true)}
              className="flex items-center gap-1 hover:text-blue-600 transition-colors py-2 cursor-pointer"
            >
              Solutions <ChevronDown className={`w-4 h-4 transition-transform ${solutionsDropdownOpen ? 'rotate-180 text-blue-600' : ''}`} />
            </button>

            {/* Solutions Dropdown Menu */}
            {solutionsDropdownOpen && (
              <div
                onMouseLeave={() => setSolutionsDropdownOpen(false)}
                className="absolute top-full left-0 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-3 my-1 space-y-1 animate-in fade-in slide-in-from-top-2 duration-150"
              >
                <button
                  onClick={() => scrollToSection('solutions')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Custom AI Academies</div>
                    <div className="text-[11px] text-slate-500">Tailored AI/LLM programs for enterprise teams</div>
                  </div>
                </button>

                <button
                  onClick={() => scrollToSection('programs')}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-slate-50 transition-colors flex items-start gap-3 cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Database className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-900">Data & Cloud Engineering</div>
                    <div className="text-[11px] text-slate-500">Modern data stack & MLOps pipelines</div>
                  </div>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => scrollToSection('programs')}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            Programs
          </button>

          <button
            onClick={() => scrollToSection('roi-calculator')}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            ROI Calculator
          </button>

          <button
            onClick={() => scrollToSection('platform')}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            LXP Platform
          </button>

          <button
            onClick={() => scrollToSection('case-studies')}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            Case Studies
          </button>

          <button
            onClick={() => scrollToSection('faqs')}
            className="hover:text-blue-600 transition-colors cursor-pointer"
          >
            FAQs
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 lg:ml-6">
          {/* Admin API Leads Inspector Toggle Button */}
          <button
            onClick={onOpenLeadsDrawer}
            title="Inspect submitted leads from API"
            className="relative flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-blue-600" />
            <span className="hidden sm:inline">Stored Leads</span>
            {leadsCount > 0 && (
              <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full min-w-[18px] text-center">
                {leadsCount}
              </span>
            )}
          </button>

          <button
            onClick={onRequestDemo}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm px-5 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all transform active:scale-95 cursor-pointer"
          >
            <span>Request Demo</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-1 gap-2 pt-2 text-sm font-medium text-slate-700">
            <button
              onClick={() => scrollToSection('solutions')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Enterprise Solutions
            </button>
            <button
              onClick={() => scrollToSection('programs')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Program Catalog
            </button>
            <button
              onClick={() => scrollToSection('roi-calculator')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              ROI & Savings Calculator
            </button>
            <button
              onClick={() => scrollToSection('platform')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              LXP Manager Dashboard
            </button>
            <button
              onClick={() => scrollToSection('case-studies')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              Case Studies & Outcomes
            </button>
            <button
              onClick={() => scrollToSection('faqs')}
              className="text-left px-3 py-2 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              FAQs
            </button>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestDemo();
              }}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl text-center shadow-sm cursor-pointer"
            >
              Schedule Enterprise Demo
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLeadsDrawer();
              }}
              className="w-full py-2.5 bg-slate-100 text-slate-700 font-semibold rounded-xl text-center border border-slate-200 cursor-pointer flex items-center justify-center gap-2"
            >
              <Database className="w-4 h-4 text-blue-600" />
              View Stored Leads ({leadsCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};