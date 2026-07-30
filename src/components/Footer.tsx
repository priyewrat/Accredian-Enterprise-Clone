import React, { useState } from 'react';
import { ShieldCheck, Mail, Phone, MapPin, ArrowRight, Sparkles } from 'lucide-react';

interface FooterProps {
  onRequestDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onRequestDemo }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubscribed(true);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-tight text-white">
                  Accredian
                </span>
                <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase -mt-1">
                  Enterprise
                </span>
              </div>
            </div>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Accredian Enterprise powers workforce transformation for tech enterprises and Fortune 500s through custom Generative AI academies, live mentor cohorts, and real-time skill telemetry.
            </p>

            <div className="pt-2 flex items-center gap-4 text-[11px] text-slate-300">
              <span className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> SOC2 Type II Certified
              </span>
              <span className="bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
                ISO 27001
              </span>
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Enterprise Tracks</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#programs" className="hover:text-blue-400 transition-colors">Generative AI & LLMs</a></li>
              <li><a href="#programs" className="hover:text-blue-400 transition-colors">AI Executive Leadership</a></li>
              <li><a href="#programs" className="hover:text-blue-400 transition-colors">Data Science & Engineering</a></li>
              <li><a href="#programs" className="hover:text-blue-400 transition-colors">AI Product Management</a></li>
              <li><a href="#programs" className="hover:text-blue-400 transition-colors">Cloud & MLOps Pipelines</a></li>
            </ul>
          </div>

          {/* Column 3: Platform & ROI */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Resources & Tools</h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#roi-calculator" className="hover:text-blue-400 transition-colors">ROI Calculator</a></li>
              <li><a href="#platform" className="hover:text-blue-400 transition-colors">LXP Manager Dashboard</a></li>
              <li><a href="#case-studies" className="hover:text-blue-400 transition-colors">Customer Case Studies</a></li>
              <li><a href="#faqs" className="hover:text-blue-400 transition-colors">Procurement FAQs</a></li>
              <li><button onClick={onRequestDemo} className="hover:text-blue-400 transition-colors text-left cursor-pointer">Request Custom Pilot</button></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Enterprise Insights</h4>
            <p className="text-slate-400">
              Subscribe to our monthly Enterprise AI Talent & Upskilling Report.
            </p>

            {newsletterSubscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl text-xs">
                ✔ Subscribed to Accredian Enterprise Insights!
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="work.email@company.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 text-xs"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-colors cursor-pointer"
                >
                  Subscribe Free
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500">
          <div>
            © {new Date().getFullYear()} Accredian Enterprise (Accent Learning Inc). All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Security & Trust</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
