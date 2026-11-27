import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/scooters';

export default function WhatsAppButton() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute bottom-full right-0 mb-3 bg-white rounded-2xl shadow-2xl p-4 w-64 border border-slate-200"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2.5 right-2.5 p-1 rounded-full hover:bg-slate-100"
              aria-label="Close WhatsApp popup"
            >
              <X className="w-3.5 h-3.5 text-slate-500" />
            </button>
            <p className="text-sm font-display font-bold text-slate-900 mb-1">
              Need help choosing?
            </p>
            <p className="text-xs text-slate-600 mb-3">
              Chat with our Yavatmal showroom team for on-road prices & test rides.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hi, I am interested in BGauss electric scooters. Please share details and on-road prices.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-2.5 rounded-xl bg-ev-600 text-white text-xs font-semibold text-center hover:bg-ev-700 transition-colors"
            >
              Chat on WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setOpen(!open)}
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-ev-600 text-white shadow-xl shadow-slate-900/20 flex items-center justify-center hover:bg-ev-700 hover:scale-105 transition-all"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </button>
    </div>
  );
}
