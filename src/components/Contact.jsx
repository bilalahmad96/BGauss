import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Send, User, Smartphone, Bike, CheckCircle2 } from 'lucide-react';
import { PHONE, WHATSAPP_NUMBER, DEALER_NAME, DEALER_ADDRESS, MAPS_LINK, scooters } from '../data/scooters';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', model: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi, I am ${form.name}. Phone: ${form.phone}. Interested in: ${form.model || 'BGauss electric scooters'}. ${form.message ? 'Note: ' + form.message : 'Please share on-road price & test ride slots.'}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-studio-50 border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-brand-600 block mb-2">
            Visit Our Showroom
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-slate-900 tracking-tight">
            Book Your Test Ride Today
          </h2>
          <p className="mt-3 text-slate-600">
            Drop by our Lohara, Yavatmal showroom or send your inquiry directly on WhatsApp.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Info & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h3 className="text-xl font-display font-bold text-slate-900 mb-5">{DEALER_NAME}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-brand-700" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Showroom Address</div>
                    <div className="text-sm text-slate-600 mt-0.5">{DEALER_ADDRESS}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-ev-50 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-ev-700" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Sales & Service Helpline</div>
                    <a href={`tel:${PHONE}`} className="text-sm font-semibold text-brand-600 hover:underline">
                      +91 {PHONE}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-slate-700" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Showroom Timings</div>
                    <div className="text-sm text-slate-600">Monday – Saturday: 10:00 AM – 7:30 PM</div>
                    <div className="text-xs text-slate-500">Sunday: Open by appointment</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-brand-900 text-white text-sm font-semibold hover:bg-brand-700 transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  Open in Google Maps
                </a>
                <a
                  href={`tel:${PHONE}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-300 text-slate-800 text-sm font-semibold hover:bg-slate-50 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call Now
                </a>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-sm h-64 bg-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3740.0!2d78.12!3d20.38!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAshtavinayak+Automobile+Yavatmal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ashtavinayak Automobile Yavatmal Location"
              />
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h3 className="text-xl font-display font-bold text-slate-900">Request a Call Back / Test Ride</h3>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                Fill your details below to connect instantly with our Yavatmal sales team.
              </p>

              {submitted ? (
                <div className="text-center py-14">
                  <CheckCircle2 className="w-12 h-12 text-ev-600 mx-auto mb-3" />
                  <h4 className="text-lg font-display font-bold text-slate-900">Request Sent!</h4>
                  <p className="text-sm text-slate-600 mt-1">Our team will reply on WhatsApp shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name *</label>
                    <div className="relative">
                      <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Enter your name"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Mobile Number *</label>
                    <div className="relative">
                      <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 outline-none text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Preferred Scooter</label>
                    <div className="relative">
                      <Bike className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <select
                        value={form.model}
                        onChange={(e) => setForm({ ...form, model: e.target.value })}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 outline-none text-sm bg-white"
                      >
                        <option value="">Help me choose</option>
                        {scooters.map((s) => (
                          <option key={s.id} value={s.name}>{s.name} ({s.price})</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Message (Optional)</label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Preferred test ride date or EMI query..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-500/20 outline-none text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-brand-900 text-white font-semibold text-base hover:bg-brand-700 transition-colors shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    Send Inquiry on WhatsApp
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
