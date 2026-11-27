import { PHONE, DEALER_NAME, DEALER_ADDRESS, MAPS_LINK } from '../data/scooters';

export default function Footer() {
  return (
    <footer className="bg-studio-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white text-slate-900 flex items-center justify-center font-display font-extrabold text-sm">
                BG
              </div>
              <div className="leading-tight">
                <span className="text-sm font-display font-bold text-white block">{DEALER_NAME}</span>
                <span className="text-[10px] font-semibold tracking-wider uppercase text-ev-500 block">
                  BGauss Official Dealer
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Authorized BGauss electric scooter showroom & service center serving Yavatmal and nearby areas.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#home" className="text-slate-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#scooters" className="text-slate-300 hover:text-white transition-colors">Scooters</a></li>
              <li><a href="#savings" className="text-slate-300 hover:text-white transition-colors">Savings Calculator</a></li>
              <li><a href="#features" className="text-slate-300 hover:text-white transition-colors">Features</a></li>
              <li><a href="#contact" className="text-slate-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Models</h4>
            <ul className="space-y-2.5 text-sm">
              {['OoWah EX', 'OoWah MAX', 'RUV350 MAX', 'RUV350 iEX', 'C12i MAX 2.0', 'C12i MAX 3.0'].map((m) => (
                <li key={m}>
                  <a href="#scooters" className="text-slate-300 hover:text-white transition-colors">
                    BGauss {m}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Showroom</h4>
            <div className="space-y-2.5 text-sm text-slate-300">
              <p className="text-slate-400">{DEALER_ADDRESS}</p>
              <p>
                Phone:{' '}
                <a href={`tel:${PHONE}`} className="text-white font-semibold hover:underline">
                  {PHONE}
                </a>
              </p>
              <a
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-ev-500 hover:text-ev-100 font-medium hover:underline"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {DEALER_NAME}. All Rights Reserved.</p>
          <p>Authorized BGauss Electric Dealership — Yavatmal, Maharashtra</p>
        </div>
      </div>
    </footer>
  );
}
