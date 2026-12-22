import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import TeamSection from './components/TeamSection';
import NewsSection from './components/NewsSection';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import type { ServiceCategory } from './data/studioData';

function App() {
  const [selectedService, setSelectedService] = useState<ServiceCategory | null>(null);

  // Link langsung seperti /#contact: gulir instan ke bagian tujuan setelah aplikasi terpasang,
  // karena smooth scroll bawaan browser terputus selama gambar dan font masih dimuat.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const handleSelectService = useCallback((service: ServiceCategory) => {
    setSelectedService(service);
    // Ditunda satu tick agar dialog yang sedang ditutup selesai mengembalikan fokusnya
    // lebih dulu; jika tidak, pengembalian fokus itu menggulir halaman kembali ke atas.
    window.setTimeout(() => {
      const heading = document.getElementById('contact-title');
      if (!heading) return;
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink font-sans">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-cobalt focus:text-white focus:px-4 focus:py-2.5 focus:rounded-full focus:font-semibold"
      >
        Lewati ke konten utama
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection onSelectService={handleSelectService} />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <PortfolioSection onSelectService={handleSelectService} />
        <TeamSection />
        <NewsSection />
        <ContactForm selectedService={selectedService} />
      </main>

      <Footer onSelectService={handleSelectService} />
    </div>
  );
}

export default App;
