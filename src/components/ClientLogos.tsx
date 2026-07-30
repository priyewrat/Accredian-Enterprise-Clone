import React from 'react';
import { CLIENT_LOGOS } from '../data/enterpriseData';

export const ClientLogos: React.FC = () => {
  return (
    <section className="bg-slate-50 border-y border-slate-200/80 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500 mb-8">
          Trusted by Chief Learning Officers & Tech Executives at World-Class Organizations
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-6 items-center justify-items-center opacity-80 hover:opacity-100 transition-opacity">
          {CLIENT_LOGOS.map((client, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center p-3 grayscale hover:grayscale-0 hover:scale-105 transition-all duration-200 cursor-default"
            >
              <span className="text-lg font-black tracking-tighter text-slate-700 hover:text-blue-700 font-serif">
                {client.logoText}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
