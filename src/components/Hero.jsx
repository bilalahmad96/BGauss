import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, MapPin, ShieldCheck, BatteryCharging, Gauge, IndianRupee } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/scooters';

const quickHighlights = [
  { icon: BatteryCharging, label: 'ARAI Range', value: 'Up to 125 km' },
  { icon: Gauge, label: 'Running Cost', value: '15 Paisa / km' },
  { icon: IndianRupee, label: 'Starting Price', value: '₹99,999*' },
  { icon: ShieldCheck, label: 'Battery Rating', value: 'IP67 Waterproof' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-to-br from-[#F1F5F9] via-[#F8FAFC] to-[#E2E8F0]/60 overflow-hidden border-b border-slate-200/80"
    >
      {/* Subtle architectural accent shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-ev-500/5 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-ev-700 text-xs font-bold tracking-wide uppercase mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-ev-500 animate-pulse" />
              <MapPin className="w-3.5 h-3.5" />
              Yavatmal's Official BGauss Showroom
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.08}
              className="text-4xl sm:text-5xl lg:text-[3.5rem] font-display font-extrabold text-slate-950 leading-[1.08] tracking-tight"
            >
              Switch to Smart
              <span className="block text-brand-700 mt-1.5">Electric Mobility.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.16}
              className="mt-5 text-base sm:text-lg text-slate-700 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Discover BGauss electric scooters at{' '}
              <strong className="text-slate-950 font-bold">अष्टविनायक Automobile</strong>.
              Built for Indian roads with metal-body strength, waterproof IP67 batteries, and running costs of just{' '}
              <span className="font-bold text-ev-700">15 paisa per km</span>.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.24}
              className="mt-8 flex flex-col sm:flex-row items-center gap-3.5 justify-center lg:justify-start"
            >
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I want to book a free test ride for BGauss electric scooter in Yavatmal.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-brand-900 text-white font-semibold text-base shadow-lg shadow-slate-900/20 hover:bg-brand-700 transition-colors"
              >
                Book Free Test Ride
                <ArrowRight className="w-4 h-4" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#scooters"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold text-base shadow-sm hover:bg-slate-50 hover:border-slate-400 transition-colors"
              >
                Explore Models & Prices
              </motion.a>
            </motion.div>

            {/* Trust Points */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0.32}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 justify-center lg:justify-start text-xs sm:text-sm font-medium text-slate-700"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-ev-600" />
                Easy EMI from ₹2,749/mo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-ev-600" />
                On-Site Service & Spares
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-ev-600" />
                Zero Petrol Cost
              </span>
            </motion.div>
          </div>

          {/* Right Showroom Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/15 border border-white bg-white"
            >
              <img
                src="/images/hero-scooter.jpg"
                alt="BGauss Electric Scooter at Ashtavinayak Automobile Showroom"
                className="w-full h-[300px] sm:h-[380px] lg:h-[440px] object-cover"
              />
              {/* Bottom caption scrim */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between text-white">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-ev-600 text-[10px] uppercase tracking-wider font-bold text-white mb-1.5">
                    Featured Model
                  </span>
                  <span className="text-lg sm:text-xl font-display font-bold block">
                    BGauss C12i MAX 3.0
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-[11px] text-slate-200 block">Ex-Showroom</span>
                  <span className="text-lg sm:text-xl font-display font-extrabold">₹1,04,999</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Clean Automotive Spec Strip */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickHighlights.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 + idx * 0.08 }}
              whileHover={{ y: -3 }}
              className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md hover:border-brand-500/40 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-brand-700" />
              </div>
              <div>
                <div className="text-xs text-slate-600 font-medium">{item.label}</div>
                <div className="text-base sm:text-lg font-display font-bold text-slate-950">{item.value}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
