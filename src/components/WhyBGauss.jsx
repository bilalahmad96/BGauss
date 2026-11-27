import { motion } from 'framer-motion';
import { Leaf, PiggyBank, Cpu, Award, Wrench, CreditCard } from 'lucide-react';
import { whyChoose } from '../data/scooters';

const iconMap = { Leaf, PiggyBank, Cpu, Award, Wrench, CreditCard };

export default function WhyBGauss() {
  return (
    <section id="why" className="py-20 sm:py-24 bg-white border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-ev-600 block mb-2">
            Why Ashtavinayak Automobile
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">
            Trusted EV Dealership in Yavatmal
          </h2>
          <p className="mt-3 text-slate-600">
            From transparent on-road pricing to instant EMI and dedicated servicing — we take care of everything.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoose.map((item, index) => {
            const Icon = iconMap[item.icon] || Leaf;
            const num = String(index + 1).padStart(2, '0');
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl p-6 sm:p-7 bg-[#F8FAFC] border border-slate-200 hover:bg-white hover:shadow-lg hover:border-slate-300 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-full bg-slate-900 text-white flex items-center justify-center group-hover:bg-ev-600 transition-colors duration-300 shadow-sm">
                    <Icon className="w-5 h-5" strokeWidth={2.1} />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-slate-400">
                    {num}
                  </span>
                </div>
                <h3 className="text-lg font-display font-bold text-slate-950">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
