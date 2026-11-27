import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Fuel, Zap, ArrowRight, TrendingDown } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/scooters';

const presets = [20, 35, 50, 75];

export default function SavingsCalculator() {
  const [dailyKm, setDailyKm] = useState(35);

  const monthlyKm = dailyKm * 30;
  const petrolMonthly = Math.round(monthlyKm * 2.33 + 400);
  const evMonthly = Math.round(monthlyKm * 0.15);
  const monthlySavings = petrolMonthly - evMonthly;
  const yearlySavings = monthlySavings * 12;
  const evPercent = Math.max(4, Math.round((evMonthly / petrolMonthly) * 100));

  return (
    <section id="savings" className="py-20 sm:py-24 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#F1F5F9] via-white to-[#ECFDF5] border border-slate-200 p-6 sm:p-10 lg:p-14 shadow-lg shadow-slate-200/60 overflow-hidden"
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-700 via-ev-500 to-brand-900" />

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            {/* Left Controls */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
                <Calculator className="w-3.5 h-3.5 text-ev-600" />
                Fuel Savings Calculator
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">
                See How Much You Save Every Year
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Slide or tap your daily Yavatmal commute distance to compare a petrol scooter against a BGauss EV.
              </p>

              {/* Slider Card */}
              <div className="mt-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-slate-700">Daily Riding Distance</span>
                  <motion.span
                    key={dailyKm}
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className="text-2xl font-display font-extrabold text-brand-900"
                  >
                    {dailyKm} km <span className="text-sm font-medium text-slate-500">/ day</span>
                  </motion.span>
                </div>

                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={dailyKm}
                  onChange={(e) => setDailyKm(Number(e.target.value))}
                  className="w-full accent-ev-600 h-2 bg-slate-200 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 font-medium mt-2">
                  <span>10 km</span>
                  <span>50 km</span>
                  <span>100 km</span>
                </div>

                {/* Quick Presets */}
                <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap gap-2">
                  {presets.map((km) => (
                    <motion.button
                      key={km}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setDailyKm(km)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                        dailyKm === km
                          ? 'bg-slate-950 text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {km} km/day
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Comparison Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl bg-white border border-rose-200/80 p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-rose-600 mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Fuel className="w-4 h-4" />
                      Petrol / Month
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-rose-50">High Cost</span>
                  </div>
                  <motion.div
                    key={petrolMonthly}
                    initial={{ y: 4, opacity: 0.5 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950"
                  >
                    ₹{petrolMonthly.toLocaleString('en-IN')}
                  </motion.div>
                  <div className="text-xs text-slate-500 mt-1">Fuel + regular servicing</div>
                  <div className="mt-3 h-2 w-full rounded-full bg-rose-100 overflow-hidden">
                    <div className="h-full w-full bg-rose-500 rounded-full" />
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3 }}
                  className="rounded-2xl bg-white border border-ev-200 p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-ev-700 mb-2">
                    <span className="inline-flex items-center gap-1.5">
                      <Zap className="w-4 h-4" />
                      BGauss EV / Month
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-ev-50">{100 - evPercent}% Cheaper</span>
                  </div>
                  <motion.div
                    key={evMonthly}
                    initial={{ y: 4, opacity: 0.5 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-2xl sm:text-3xl font-display font-extrabold text-ev-700"
                  >
                    ₹{evMonthly.toLocaleString('en-IN')}
                  </motion.div>
                  <div className="text-xs text-slate-500 mt-1">Home electricity @ 15p/km</div>
                  <div className="mt-3 h-2 w-full rounded-full bg-ev-100 overflow-hidden">
                    <motion.div
                      animate={{ width: `${evPercent}%` }}
                      transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                      className="h-full bg-ev-600 rounded-full"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Annual Savings Highlight */}
              <motion.div
                whileHover={{ y: -2 }}
                className="rounded-2xl bg-slate-950 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-ev-500">
                    <TrendingDown className="w-4 h-4" />
                    Your Annual Savings
                  </div>
                  <motion.div
                    key={yearlySavings}
                    initial={{ scale: 0.94, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1"
                  >
                    ₹{yearlySavings.toLocaleString('en-IN')}{' '}
                    <span className="text-base font-medium text-slate-300">/ year</span>
                  </motion.div>
                </div>
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I ride ${dailyKm} km daily and want to know which BGauss scooter fits me best.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-ev-600 text-white font-semibold text-sm hover:bg-ev-500 transition-colors flex-shrink-0 shadow-md"
                >
                  Get Recommendation
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
