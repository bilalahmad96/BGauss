import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Battery, Gauge, Timer, Cpu, Package, Download, Phone, MessageCircle, Check, ArrowRight } from 'lucide-react';
import { scooters, WHATSAPP_NUMBER, PHONE } from '../data/scooters';

const categories = [
  { id: 'all', label: 'All Models (6)' },
  { id: 'city', label: 'City Commute' },
  { id: 'rugged', label: 'Rugged 16" Alloy' },
  { id: 'family', label: 'Family EV' },
];

const specIcons = {
  range: Battery,
  topSpeed: Gauge,
  battery: Battery,
  charging: Timer,
  motor: Cpu,
  storage: Package,
};

const specLabels = {
  range: 'ARAI Range',
  topSpeed: 'Top Speed',
  battery: 'Battery Type',
  charging: 'Charging Time',
  motor: 'Motor Power',
  storage: 'Boot Space',
};

function ScooterModal({ scooter, onClose }) {
  if (!scooter) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 24 }}
        transition={{ type: 'spring', damping: 26, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-slate-200"
      >
        <button
          onClick={onClose}
          className="sticky top-4 float-right mr-4 mt-4 z-10 p-2 rounded-full bg-white border border-slate-200 hover:bg-slate-100 transition-colors shadow-sm"
          aria-label="Close details"
        >
          <X className="w-5 h-5 text-slate-800" />
        </button>

        {/* Studio Top Banner */}
        <div className="bg-[#F1F5F9] p-6 sm:p-8 border-b border-slate-200">
          <div className="grid sm:grid-cols-2 gap-6 items-center">
            <div className="bg-white rounded-2xl p-4 border border-slate-200 flex items-center justify-center shadow-sm">
              <img
                src={scooter.image}
                alt={scooter.name}
                className="w-full h-48 sm:h-56 object-contain"
              />
            </div>
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-bold mb-2">
                {scooter.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-slate-950">
                {scooter.name}
              </h3>
              <p className="text-slate-700 text-sm mt-2 leading-relaxed">{scooter.tagline}</p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-3xl font-display font-extrabold text-slate-950">{scooter.price}</span>
                <span className="text-xs font-bold text-ev-700 bg-ev-50 border border-ev-100 px-2.5 py-1 rounded-md">
                  EMI from {scooter.emi}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-1">{scooter.priceNote}</p>
            </div>
          </div>
        </div>

        {/* Specs & Features */}
        <div className="p-6 sm:p-8">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Technical Specifications
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-7">
            {Object.entries(scooter.specs).map(([key, value]) => {
              const Icon = specIcons[key] || Battery;
              return (
                <div key={key} className="flex items-center gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <Icon className="w-5 h-5 text-brand-700 flex-shrink-0" />
                  <div>
                    <div className="text-[11px] text-slate-600 font-medium">{specLabels[key]}</div>
                    <div className="text-sm font-bold text-slate-950">{value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Key Highlights
          </h4>
          <ul className="grid sm:grid-cols-2 gap-2.5 mb-7">
            {scooter.features.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-800">
                <Check className="w-4 h-4 text-ev-600 flex-shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-200">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I am interested in ${scooter.name} (${scooter.price}). I would like to book a test ride.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-900 text-white font-semibold hover:bg-brand-700 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book Test Ride on WhatsApp
            </a>
            <a
              href={`tel:${PHONE}`}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 text-slate-900 font-semibold hover:bg-slate-50 transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Showroom
            </a>
            {scooter.specSheet && (
              <a
                href={scooter.specSheet}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-slate-100 text-slate-800 font-semibold hover:bg-slate-200 transition-colors"
              >
                <Download className="w-4 h-4" />
                Brochure
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Scooters() {
  const [selectedScooter, setSelectedScooter] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = activeCategory === 'all'
    ? scooters
    : scooters.filter((s) => s.category === activeCategory);

  return (
    <section id="scooters" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-700 block mb-2">
              Electric Scooter Lineup
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-950 tracking-tight">
              Find Your Perfect BGauss
            </h2>
            <p className="mt-2 text-slate-600 max-w-xl">
              Compare range, specs, and ex-showroom pricing across all 6 models available at our Yavatmal showroom.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-brand-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200/70 hover:text-slate-950'
                }`}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filtered.map((scooter, index) => (
            <motion.article
              key={scooter.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              whileHover={{ y: -6 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-shadow duration-300 flex flex-col"
            >
                {/* Clean Studio Photo Area */}
                <div className="relative bg-[#F3F5F7] px-6 pt-8 pb-6 flex items-center justify-center h-60 overflow-hidden">
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white text-slate-900 border border-slate-200 text-xs font-bold shadow-sm">
                    {scooter.badge}
                  </span>
                  <img
                    src={scooter.image}
                    alt={scooter.name}
                    className="h-48 w-full object-contain group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-display font-bold text-slate-950">{scooter.name}</h3>
                  <p className="text-slate-600 text-sm mt-1.5 leading-relaxed">{scooter.tagline}</p>

                  {/* Clean 3-column Spec Bar */}
                  <div className="mt-5 grid grid-cols-3 gap-2 py-3 px-3 rounded-2xl bg-slate-50 border border-slate-200/80 text-center">
                    <div>
                      <div className="text-[11px] text-slate-500 font-medium">Range</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-950">{scooter.specs.range}</div>
                    </div>
                    <div className="border-x border-slate-200">
                      <div className="text-[11px] text-slate-500 font-medium">Top Speed</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-950">{scooter.specs.topSpeed}</div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 font-medium">Charge</div>
                      <div className="text-xs sm:text-sm font-bold text-slate-950">{scooter.specs.charging.split(' ')[0]} hrs</div>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="mt-5 flex items-baseline justify-between">
                    <div>
                      <span className="text-2xl font-display font-extrabold text-slate-950">{scooter.price}</span>
                      <span className="block text-[11px] text-slate-500 font-medium">{scooter.priceNote}</span>
                    </div>
                    <span className="text-xs font-bold text-ev-700 bg-ev-50 border border-ev-100 px-2.5 py-1 rounded-lg">
                      EMI {scooter.emi}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex gap-3">
                    <button
                      onClick={() => setSelectedScooter(scooter)}
                      className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 text-slate-900 text-sm font-semibold hover:bg-slate-50 transition-colors"
                    >
                      Full Specs
                    </button>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I am interested in ${scooter.name} (${scooter.price}). Please share on-road price in Yavatmal and book a test ride.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-brand-900 text-white text-sm font-semibold hover:bg-brand-700 transition-colors"
                    >
                      Book Ride
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedScooter && (
          <ScooterModal scooter={selectedScooter} onClose={() => setSelectedScooter(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
