import React from 'react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        
        <motion.div 
          className="md:col-span-5 flex justify-center"
        >
          <div className="relative group w-64 h-80 sm:w-72 sm:h-96">
            {/* Glow Border Effect - Ganti ke Aqua */}
            <div className="absolute -inset-1 bg-gradient-to-r from-accent to-accent-dark rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
            
            {/* Box Foto */}
            <div className="relative w-full h-full rounded-2xl bg-dark-card border border-gray-800 overflow-hidden flex items-center justify-center text-gray-500">
              <img 
                src="/diri.jpeg" 
                alt="Profile" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="md:col-span-7 space-y-6"
        >
          {/* Badge - Aqua */}
          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Jorgi Saputra
            </h1>
            </div>
          <div className="inline-block px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wider uppercase">
            Sedikit Cerita
          </div>

          {/* ... teks deskripsi tetep ... */}

          {/* Key Points - Judul Aqua */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-800/80">
            <div>
              <h4 className="text-accent text-lg font-bold">Tentang Saya</h4>
              <p className="text-gray-500 text-xs mt-1">saya Jorgi Saputra, seorang yang tertarik pada dunia Networking, Cloud, dan Software Development. Saya senang mempelajari teknologi baru serta membangun solusi yang bermanfaat melalui proyek nyata.</p>
            </div>
            <div>
              <h4 className="text-accent text-lg font-bold">Bidang Keahlian</h4>
              <p className="text-gray-500 text-xs mt-1">Saya telah mengembangkan kemampuan di bidang Computer Networking, AI Prompt Engineering, Cyber Security, Cloud Computing, dan web serta terus meningkatkan keterampilan melalui pembelajaran berkelanjutan dan penerapan pada berbagai proyek.</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}