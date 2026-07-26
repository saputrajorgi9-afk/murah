import React, { useState } from 'react';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import ContactModal from './components/ContactModal';

export default function App() {
  const [isLoading, setIsLoading] = useState(true); // kalau mau dipasang loading ubah ke true
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-accent selection:text-dark-bg">
      {isLoading ? (
        <LoadingScreen onComplete={() => setIsLoading(false)} />
      ) : (
        <>
          {/* Navbar dikasih fungsi pembuka modal */}
          <Navbar onOpenContact={() => setIsContactOpen(true)} />
          
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Certificates />
          </main>

          {/* Footer Call To Action */}
          <footer className="py-20 text-center border-t border-gray-800/80 bg-dark-card/30">
            <div className="max-w-2xl mx-auto px-6 space-y-6">
              <h2 className="text-3xl font-bold text-white">Siap Bekerja Sama?</h2>
              <p className="text-gray-400 text-sm">
                Gw selalu terbuka untuk peluang karir Network Engineer, proyek otomatisasi jaringan, atau diskusi teknis.
              </p>
              <button 
                onClick={() => setIsContactOpen(true)}
                className="px-8 py-3.5 rounded-full bg-accent text-dark-bg font-bold text-sm hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] transition-all duration-300"
              >
                Hubungi Saya →
              </button>
            </div>
          </footer>

          {/* Modal Pop-Up Halaman Kontak */}
          <ContactModal 
            isOpen={isContactOpen} 
            onClose={() => setIsContactOpen(false)} 
          />
        </>
      )}
    </div>
  );
}