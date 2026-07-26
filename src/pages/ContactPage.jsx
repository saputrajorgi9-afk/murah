import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function ContactPage() {
  const [copiedText, setCopiedText] = useState('');

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-bg text-white py-12 px-4 sm:px-8 relative overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Tombol Kembali ke Beranda */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-accent transition-colors bg-dark-card/60 border border-gray-800 px-4 py-2 rounded-full backdrop-blur-md"
        >
          ← Kembali ke Beranda
        </Link>

        {/* Card Utama Halaman Kontak */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-dark-card/40 border border-gray-800/80 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl space-y-8"
        >
          
          {/* Header & Foto Profil */}
          <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-left border-b border-gray-800/80 pb-8">
            
            {/* Frame Foto Kamu */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-accent/40 shadow-[0_0_25px_rgba(0,255,255,0.2)] bg-gray-900">
                <img 
                  src="/foto-profil.jpg" // Ganti sesuai nama file foto kamu di folder public
                  alt="Foto Profil" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-dark-card animate-pulse" />
            </div>

            {/* Nama & Info Singkat */}
            <div className="space-y-2 flex-1">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
                <span>Network Engineer & Automation Enthusiast</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Hubungi Saya
              </h1>
              <p className="text-gray-400 text-xs sm:text-sm max-w-lg leading-relaxed">
                Terima kasih sudah mampir! Kamu bisa menghubungi saya secara langsung via WhatsApp, Email, atau mengunduh ringkasan riwayat hidup saya (CV).
              </p>

              {/* TOMBOL UNDUH CV (Di Bawah Foto & Info Profil) */}
              <div className="pt-2">
                <a 
                  href="/CV-Jorgi-Saputra.pdf" 
                  download="CV-Jorgi-Saputra.pdf"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-dark-bg font-bold text-xs font-mono hover:shadow-[0_0_25px_rgba(0,255,255,0.5)] hover:scale-105 transition-all duration-300"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
                  </svg>
                  <span>UNDUH CURRICULUM VITAE (PDF)</span>
                </a>
              </div>
            </div>

          </div>

          {/* Grid Kontak & Jejaring */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* WhatsApp Card */}
            <a 
              href="https://wa.me/6281234567890" // Ganti dengan nomor WhatsApp kamu
              target="_blank" 
              rel="noreferrer"
              className="p-5 rounded-2xl bg-dark-bg/80 border border-gray-800 hover:border-emerald-500/50 flex items-center justify-between transition-all group"
            >
              <div className="space-y-1">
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
            <div className="p-5 rounded-2xl bg-dark-bg/80 border border-gray-800 hover:border-accent/50 flex items-center justify-between transition-all group">
              <div className="space-y-1 pr-2 truncate">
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

          </div>

          {/* Profil Jejaring Sosial */}
          <div className="p-5 rounded-2xl bg-dark-bg/80 border border-gray-800 space-y-3">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Profil Jejaring</span>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-dark-card border border-gray-800/80 text-gray-300 hover:text-accent hover:border-accent/40 text-center transition-all flex items-center justify-center gap-1 group"
              >
                <span>LinkedIn</span>
                <span className="group-hover:translate-x-0.5 transition-transform text-[10px]">↗</span>
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer" 
                className="p-3 rounded-xl bg-dark-card border border-gray-800/80 text-gray-300 hover:text-accent hover:border-accent/40 text-center transition-all flex items-center justify-center gap-1 group"
              >
                <span>GitHub</span>
                <span className="group-hover:translate-x-0.5 transition-transform text-[10px]">↗</span>
              </a>
            </div>
          </div>

        </motion.div>

      </div>
    </div>
  );
}