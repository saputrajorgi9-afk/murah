import React from 'react';
import { experienceData } from '../data/portfolioData';
import ScrollFade from './ScrollFade';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <ScrollFade>
        <div className="text-center mb-16 space-y-3">
          <span className="px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wider uppercase">
            Jejak Langkah
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Pengalaman Kerja
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-sm">
            Perjalanan profesional dan proyek jaringan yang pernah gw tangani.
          </p>
        </div>
      </ScrollFade>

      <div className="relative border-l-2 border-gray-800 pl-6 md:pl-10 space-y-12 ml-2 md:ml-6">
        {experienceData.map((item, index) => (
          <ScrollFade key={index} delay={index * 0.15}>
            <div className="relative group">
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-dark-bg border-2 border-accent group-hover:scale-125 group-hover:bg-accent transition-all duration-300 shadow-[0_0_10px_rgba(0,255,255,0.5)]" />

              <div className="p-6 md:p-8 rounded-2xl bg-dark-card border border-gray-800/80 group-hover:border-accent/30 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start md:items-center">
                
                <div className="w-full md:w-32 h-32 flex-shrink-0 rounded-xl overflow-hidden border border-gray-800 relative group-hover:border-accent/40 transition-colors">
                  <img 
                    src={item.image} 
                    alt={item.company} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                <div className="space-y-2 flex-1">
                  <span className="text-xs font-semibold text-accent tracking-wider uppercase block">
                    {item.period}
                  </span>
                  <h3 className="text-xl font-bold text-white group-hover:text-accent-light transition-colors">
                    {item.role}
                  </h3>
                  <p className="text-gray-400 text-xs font-medium pb-2 border-b border-gray-800/80">
                    {item.company}
                  </p>
                  <p className="text-gray-300 text-sm leading-relaxed pt-1">
                    {item.description}
                  </p>
                </div>

              </div>
            </div>
          </ScrollFade>
        ))}
      </div>
    </section>
  );
}