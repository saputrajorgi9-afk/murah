import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactModal({ isOpen, onClose }) {
  const [copiedText, setCopiedText] = useState('');

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          
          {/* Backdrop Gelap dengan Blur */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Box Utama Modal */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-dark-card border border-gray-800 rounded-3xl max-w-lg w-full p-6 sm:p-8 z-10 shadow-2xl space-y-6 my-auto overflow-hidden"
          >
            
            {/* Background Glow Effect */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-accent/15 rounded-full blur-[80px] pointer-events-none" />

            {/* Tombol Silang Close */}
            <button 
              onClick={onClose}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-gray-800/80 text-gray-400 hover:text-white hover:bg-gray-700 flex items-center justify-center transition-colors z-20 text-sm font-mono"
            >
              ✕
            </button>

            {/* Header Modal */}
            <div className="text-center space-y-2 pt-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Status: Available for Hire</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Hubungi Saya
              </h2>
              <p className="text-gray-400 text-xs sm:text-sm">
                Pilih jalur komunikasi di bawah atau unduh CV lengkap saya.
              </p>
            </div>

            {/* Tombol Unduh CV Prominen */}
            <a 
              href="/CV-Jorgi-Saputra.pdf" 
              download="CV-Jorgi-Saputra.pdf"
              className="w-full py-3.5 px-4 rounded-2xl bg-accent text-dark-bg font-bold text-xs font-mono flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-300 group"
            >
              <svg className="w-4 h-4 fill-current group-hover:translate-y-0.5 transition-transform" viewBox="0 0 24 24">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
              </svg>
              <span>UNDUH CURRICULUM VITAE (PDF)</span>
            </a>

            {/* Daftar Kontak Utama */}
            <div className="space-y-3">
              
              {/* WhatsApp Card */}
              <a 
                href="https://wa.me/6281234567890" 
                target="_blank" 
                rel="noreferrer"
                className="p-4 rounded-2xl bg-dark-bg border border-gray-800 hover:border-emerald-500/50 flex items-center justify-between transition-all group"
              >
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider block">WhatsApp Fast Response</span>
                  <p className="text-sm font-semibold text-white group-hover:text-emerald-400 transition-colors">
                    +62 812-3456-7890
                  </p>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20 group-hover:scale-105 transition-transform">
                  Chat ↗
                </span>
              </a>

              {/* Email Card */}
              <div className="p-4 rounded-2xl bg-dark-bg border border-gray-800 hover:border-accent/50 flex items-center justify-between transition-all group">
                <div className="space-y-0.5 pr-2 truncate">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Direct Email</span>
                  <p className="text-sm font-semibold text-white group-hover:text-accent transition-colors truncate">
                    saputrajorgi9@gmail.com
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={() => handleCopy("saputrajorgi9@gmail.com", "Email")}
                    className="text-xs font-mono text-accent bg-accent/10 px-3 py-1.5 rounded-xl border border-accent/20 hover:bg-accent/20 transition-all"
                  >
                    {copiedText === 'Email' ? 'Copied! ✓' : 'Copy'}
                  </button>
                  <a 
                    href="mailto:saputrajorgi9@gmail.com"
                    className="text-xs font-mono text-white bg-gray-800 px-3 py-1.5 rounded-xl border border-gray-700 hover:bg-gray-700 transition-all"
                  >
                    Send ↗
                  </a>
                </div>
              </div>

              {/* Profil Jejaring Sosial */}
              <div className="p-4 rounded-2xl bg-dark-bg border border-gray-800 space-y-3">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Profil Jejaring</span>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-2.5 rounded-xl bg-dark-card border border-gray-800/80 text-gray-300 hover:text-accent hover:border-accent/40 text-center transition-all flex items-center justify-center gap-1 group"
                  >
                    <span>LinkedIn</span>
                    <span className="group-hover:translate-x-0.5 transition-transform text-[10px]">↗</span>
                  </a>
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-2.5 rounded-xl bg-dark-card border border-gray-800/80 text-gray-300 hover:text-accent hover:border-accent/40 text-center transition-all flex items-center justify-center gap-1 group"
                  >
                    <span>GitHub</span>
                    <span className="group-hover:translate-x-0.5 transition-transform text-[10px]">↗</span>
                  </a>
                </div>
              </div>

            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}