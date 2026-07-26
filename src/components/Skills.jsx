import React from 'react';
import { skillsData } from '../data/portfolioData';
import ScrollFade from './ScrollFade';

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 max-w-6xl mx-auto">
      <ScrollFade>
        <div className="text-center mb-16 space-y-3">
          <span className="px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wider uppercase">
            Keahlian
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Teknologi & Tools
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-sm">
            Perangkat dan bahasa yang sering gw gunakan untuk merealisasikan ide.
          </p>
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillsData.map((group, idx) => (
          <ScrollFade key={idx} delay={idx * 0.15}>
            <div className="p-6 rounded-2xl bg-dark-card border border-gray-800/80 hover:border-accent/40 transition-all duration-300 relative group h-full">
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity duration-300 pointer-events-none" />

              <h3 className="text-xl font-bold text-white mb-6 border-b border-gray-800 pb-3">
                {group.category}
              </h3>

              <div className="space-y-4">
                {group.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="flex items-center justify-between">
                    <span className="text-gray-300 font-medium text-sm">{skill.name}</span>
                    <span className="text-xs text-accent/80 px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollFade>
        ))}
      </div>
    </section>
  );
}