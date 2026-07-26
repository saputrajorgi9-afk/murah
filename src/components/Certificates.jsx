import React from 'react';
import { mainCertificates, supportingCertificates } from '../data/portfolioData';
import ScrollFade from './ScrollFade';

export default function Certificates() {
  return (
    <section id="certificates" className="py-24 px-6 max-w-6xl mx-auto space-y-20">
      
      {/* Header Section */}
      <ScrollFade>
        <div className="text-center space-y-3">
          <span className="px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wider uppercase">
            Lisensi & Kredensial
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Sertifikasi Industri
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-sm">
            Validasi kompetensi teknis utama dan kursus pendukung yang telah gw jalani.
          </p>
        </div>
      </ScrollFade>

      {/* BLOK 1: Sertifikasi Utama (3 Sertifikat - Status Menyusul) */}
      <div className="space-y-6">
        <ScrollFade>
          <div className="flex items-center gap-3 border-b border-gray-800 pb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <h3 className="text-xl font-bold text-white">Sertifikasi Utama</h3>
            <span className="text-xs text-amber-400/90 bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20 font-mono">
              In Progress
            </span>
          </div>
        </ScrollFade>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mainCertificates.map((cert, idx) => (
            <ScrollFade key={cert.id} delay={idx * 0.15}>
              <div className="p-6 rounded-2xl bg-dark-card/60 border border-amber-500/30 relative overflow-hidden group hover:border-amber-500/60 transition-all duration-300">
                {/* Visual Ribbon / Badge Pending */}
                <div className="absolute -right-12 top-5 rotate-45 bg-amber-500/20 text-amber-300 text-[9px] font-mono font-bold py-1 px-10 border border-amber-500/30">
                  MENYUSUL
                </div>

                <div className="space-y-4">
                  <span className="text-xs font-mono text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20 inline-block">
                    {cert.issuer}
                  </span>

                  <div>
                    <h4 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                      {cert.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-800/80 flex items-center justify-between text-[11px] font-mono text-amber-400/80">
                    <span>Status:</span>
                    <span className="italic">{cert.status}</span>
                  </div>
                </div>
              </div>
            </ScrollFade>
          ))}
        </div>
      </div>

     {/* BLOK 2: Sertifikasi Pendukung (6 Sertifikat - Grid 3 Kolom) */}
<div className="space-y-6">
  <ScrollFade>
    <div className="flex items-center gap-3 border-b border-gray-800 pb-3">
      <span className="w-2.5 h-2.5 rounded-full bg-accent" />
      <h3 className="text-xl font-bold text-white">Sertifikasi & Course Pendukung</h3>
    </div>
  </ScrollFade>

  {/* Grid 3 Kolom Simetris (2 Baris) */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {supportingCertificates.map((cert, idx) => (
      <ScrollFade key={cert.id} delay={idx * 0.1}>
        <div 
          onClick={() => setSelectedCert(cert)}
          className="p-6 rounded-2xl bg-dark-card border border-gray-800/80 hover:border-accent/50 transition-all duration-300 flex flex-col justify-between h-full group cursor-pointer hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)]"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-accent bg-accent/10 border border-accent/20 px-2.5 py-1 rounded-full">
                {cert.issuer}
              </span>
              <span className="text-[11px] text-gray-500 font-mono">{cert.date}</span>
            </div>

            <h4 className="text-base font-bold text-white group-hover:text-accent-light transition-colors">
              {cert.title}
            </h4>

            <p className="text-[11px] font-mono text-gray-400">
              ID: <span className="text-gray-300">{cert.credentialId}</span>
            </p>
          </div>

          <div className="pt-4 border-t border-gray-800/60 mt-4 flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {cert.tags.map((tag, tIdx) => (
                <span key={tIdx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-800/80 text-gray-300 border border-gray-700/50">
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-xs text-accent font-semibold group-hover:translate-x-1 transition-transform">
              🔍 Lihat
            </span>
          </div>
        </div>
      </ScrollFade>
    ))}
  </div>
</div>

</section>
  );
}