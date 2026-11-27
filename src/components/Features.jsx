import { motion } from 'framer-motion';
import { Zap, Gauge, BatteryCharging, Smartphone, Monitor, Shield, Disc, IndianRupee } from 'lucide-react';
import { features } from '../data/scooters';

const iconMap = {
  Zap,
  Gauge,
  BatteryCharging,
  Smartphone,
  Monitor,
  Shield,
  Armchair: Disc,
  IndianRupee,
};

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-24 bg-[#F8FAFC] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-brand-700 block mb-2">
            Engineered for India
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">
            Built for Everyday Reliability
          </h2>
          <p className="mt-3 text-slate-600">
            Every BGauss scooter combines automotive-grade safety, waterproof battery engineering, and smart connectivity.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Zap;
            const num = String(index + 1).padStart(2, '0');
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
                className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-lg hover:border-slate-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top executive metric header */}
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:bg-ev-600 transition-colors duration-300">
                        <Icon className="w-4 h-4" strokeWidth={2.2} />
                      </div>
                      <span className="text-[11px] font-bold tracking-widest text-slate-400">
                        {num}
                      </span>
                    </div>
                    <span className="text-sm font-display font-extrabold text-slate-900 bg-slate-100 group-hover:bg-ev-50 group-hover:text-ev-700 px-3 py-1 rounded-full transition-colors">
                      {feature.stat}
                    </span>
                  </div>

                  <h3 className="text-base font-display font-bold text-slate-950">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
