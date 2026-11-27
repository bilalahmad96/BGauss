import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Scooters from './components/Scooters';
import SavingsCalculator from './components/SavingsCalculator';
import Features from './components/Features';
import WhyBGauss from './components/WhyBGauss';
import Testimonials from './components/Testimonials';
import CTABanner from './components/CTABanner';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Scooters />
        <SavingsCalculator />
        <Features />
        <WhyBGauss />
        <Testimonials />
        <CTABanner />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
