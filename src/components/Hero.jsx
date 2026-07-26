import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center px-6 relative pt-20 overflow-hidden">
      {/* Background Decorative Glows - Ganti ke Aqua */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-accent/20 to-accent-dark/10 rounded-full blur-[140px] pointer-events-none" />
      
      {/* Grid Pattern overlay - Tetap tipis */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-4xl text-center z-10 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Badge - Warna Aqua */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent-light text-xs font-semibold tracking-wider uppercase backdrop-blur-md shadow-[0_0_15px_rgba(0,255,255,0.15)]">
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            Available for Collaboration
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-black tracking-tight text-white leading-tight"
        >
          Membangun Karya <br className="hidden md:block" />
          Berkelas <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-light via-accent to-accent-dark">Digital</span>.
        </motion.h1>

        {/* ... deskripsi tetap sama ... */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-4"
        >
          {/* Main Button - Gradasi Aqua */}
          <a
            href="#projects"
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-accent to-accent-dark text-dark-bg font-bold text-sm hover:shadow-[0_0_25px_rgba(0,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Lihat Portfolio
          </a>
          {/* Outline Button - Hover Aqua */}
          <a
            href="#about"
            className="w-full sm:w-auto px-8 py-4 rounded-full border border-gray-700/80 text-gray-300 font-semibold text-sm hover:border-accent/50 hover:text-white transition-all duration-300 bg-dark-card/40 backdrop-blur-md"
          >
            Tentang Saya
          </a>
        </motion.div>
      </div>
    </section>
  );
}