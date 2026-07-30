import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Clock, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

interface RoiCalculatorProps {
  onRequestDemoWithRoi: (teamSize: number, projectedSavings: number) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onRequestDemoWithRoi }) => {
  const [teamSize, setTeamSize] = useState<number>(35);
  const [avgHourlyCost, setAvgHourlyCost] = useState<number>(65); // $65/hr (~$130k/year)
  const [hoursSavedPerWeek, setHoursSavedPerWeek] = useState<number>(6); // 6 hours saved per week per engineer with AI

  // Calculations
  const weeksPerYear = 48;
  const totalAnnualHoursSaved = teamSize * hoursSavedPerWeek * weeksPerYear;
  const grossAnnualSavings = totalAnnualHoursSaved * avgHourlyCost;
  const estimatedAccredianCost = teamSize * 1800; // ~$1.8k per employee upskilling investment
  const netAnnualSavings = Math.max(0, grossAnnualSavings - estimatedAccredianCost);
  const roiPercentage = estimatedAccredianCost > 0
    ? Math.round((netAnnualSavings / estimatedAccredianCost) * 100)
    : 0;
  const paybackMonths = grossAnnualSavings > 0
    ? ((estimatedAccredianCost / (grossAnnualSavings / 12))).toFixed(1)
    : '0';

  return (
    <section id="roi-calculator" className="py-20 bg-gradient-to-b from-slate-900 to-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 uppercase tracking-widest bg-teal-500/10 px-3.5 py-1.5 rounded-full border border-teal-500/30">
            <Calculator className="w-3.5 h-3.5" /> Interactive Enterprise ROI Model
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4">
            Calculate Your Organization's AI Productivity Savings
          </h2>
          <p className="text-slate-300 text-base mt-3">
            See how upskilling your engineers and tech leaders in Generative AI directly translates to hours saved and enterprise ROI.
          </p>
        </div>

        {/* Interactive Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-900/80 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl backdrop-blur-md">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Slider 1: Team Size */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label htmlFor="team-size-slider" className="text-slate-200 flex items-center gap-2">
                  <span>Team Size to Upskill:</span>
                </label>
                <span className="bg-blue-600 text-white font-bold px-3 py-1 rounded-lg text-base">
                  {teamSize} Employees
                </span>
              </div>
              <input
                id="team-size-slider"
                type="range"
                min="5"
                max="250"
                step="5"
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>5 employees</span>
                <span>100 employees</span>
                <span>250+ enterprise</span>
              </div>
            </div>

            {/* Slider 2: Average Hourly Cost */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label htmlFor="hourly-cost-slider" className="text-slate-200">
                  Average Hourly Engineer Rate:
                </label>
                <span className="bg-indigo-600 text-white font-bold px-3 py-1 rounded-lg text-base">
                  ${avgHourlyCost} / hr
                </span>
              </div>
              <input
                id="hourly-cost-slider"
                type="range"
                min="30"
                max="150"
                step="5"
                value={avgHourlyCost}
                onChange={(e) => setAvgHourlyCost(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>$30/hr</span>
                <span>$65/hr (Avg Senior Eng)</span>
                <span>$150/hr</span>
              </div>
            </div>

            {/* Slider 3: Hours Saved per Week */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm font-semibold">
                <label htmlFor="hours-saved-slider" className="text-slate-200">
                  Estimated Weekly Hours Saved with AI:
                </label>
                <span className="bg-teal-600 text-white font-bold px-3 py-1 rounded-lg text-base">
                  {hoursSavedPerWeek} hrs / week / person
                </span>
              </div>
              <input
                id="hours-saved-slider"
                type="range"
                min="2"
                max="15"
                step="1"
                value={hoursSavedPerWeek}
                onChange={(e) => setHoursSavedPerWeek(Number(e.target.value))}
                className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>2 hrs (Basic tools)</span>
                <span>6 hrs (Average)</span>
                <span>15 hrs (Full AI Integration)</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-slate-400 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Based on benchmark metrics from 120+ Accredian enterprise corporate deployments.</span>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 p-6 sm:p-8 rounded-2xl border border-blue-500/30 space-y-6 shadow-xl">
            
            <div className="text-xs font-bold uppercase tracking-wider text-blue-400">
              Projected Annual Impact
            </div>

            {/* Big Stat 1: Dollar Savings */}
            <div>
              <div className="text-xs text-slate-400 font-medium">Estimated Net Annual Savings</div>
              <div className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-emerald-300 to-blue-200 tracking-tight mt-1">
                ${netAnnualSavings.toLocaleString()}
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-slate-800">
              <div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-400" /> Annual Hours Saved
                </div>
                <div className="text-xl font-bold text-white mt-1">
                  {totalAnnualHoursSaved.toLocaleString()} hrs
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-teal-400" /> Projected ROI
                </div>
                <div className="text-xl font-bold text-teal-400 mt-1">
                  +{roiPercentage}%
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" /> Payback Period
                </div>
                <div className="text-lg font-bold text-white mt-1">
                  ~{paybackMonths} Months
                </div>
              </div>

              <div>
                <div className="text-xs text-slate-400 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5 text-indigo-400" /> Per Employee Investment
                </div>
                <div className="text-lg font-bold text-white mt-1">
                  ~$1,800
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => onRequestDemoWithRoi(teamSize, netAnnualSavings)}
              className="w-full py-4 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Get Customized Executive ROI Report</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
