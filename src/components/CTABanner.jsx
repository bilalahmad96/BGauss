import { motion } from 'framer-motion';
import { ArrowRight, Phone, MapPin } from 'lucide-react';
import { WHATSAPP_NUMBER, PHONE } from '../data/scooters';

export default function CTABanner() {
  return (
    <section className="py-16 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl bg-gradient-to-br from-[#F1F5F9] via-white to-[#ECFDF5] border border-slate-200 px-6 sm:px-12 py-12 sm:py-14 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-lg shadow-slate-200/60 overflow-hidden"
        >
          {/* Subtle accent bar on left */}
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-brand-700 to-ev-600" />

          <div className="text-center lg:text-left max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ev-50 border border-ev-100 text-xs font-bold uppercase tracking-widest text-ev-700 mb-3">
              <MapPin className="w-3.5 h-3.5" />
              Test Ride Available Daily
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">
              Experience BGauss at Our Showroom
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Visit <strong className="text-slate-900">अष्टविनायक Automobile</strong> on Darwha Road, Lohara, Yavatmal for a free test ride and instant EMI quote.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 w-full lg:w-auto">
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I would like to book a free test ride at your Yavatmal showroom.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-950 text-white font-semibold hover:bg-brand-700 transition-colors shadow-md"
            >
              Book Free Test Ride
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              href={`tel:${PHONE}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold hover:bg-slate-50 hover:border-slate-400 transition-colors shadow-sm"
            >
              <Phone className="w-4 h-4 text-ev-600" />
              Call {PHONE}
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
