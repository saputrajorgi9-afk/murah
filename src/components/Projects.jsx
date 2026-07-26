import React from 'react';
import { projectsData } from '../data/portfolioData';
import ScrollFade from './ScrollFade';

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <ScrollFade>
        <div className="text-center mb-16 space-y-3">
          <span className="px-3 py-1 rounded-md bg-accent/10 border border-accent/20 text-accent text-xs font-semibold tracking-wider uppercase">
            Portfolio Showcase
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Proyek Jaringan Unggulan
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-sm">
            Beberapa arsitektur jaringan, eksperimen otomatisasi, dan implementasi keamanan yang pernah gw bangun.
          </p>
        </div>
      </ScrollFade>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projectsData.map((project, idx) => (
          <ScrollFade key={project.id} delay={idx * 0.15}>
            <div className="group rounded-2xl bg-dark-card border border-gray-800/80 hover:border-accent/40 transition-all duration-300 overflow-hidden flex flex-col h-full hover:-translate-y-1">
              
              {/* Gambar / Topologi Proyek */}
              <div className="relative h-48 overflow-hidden bg-gray-900">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-dark-bg/80 border border-accent/30 text-accent text-[10px] font-semibold tracking-wide uppercase backdrop-blur-md">
                  {project.category}
                </span>
              </div>

              {/* Konten Detail */}
              <div className="p-6 flex flex-col flex-1 justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-xs leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags & Action */}
                <div className="space-y-4 pt-2 border-t border-gray-800/60">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2 py-0.5 rounded bg-gray-800/80 text-gray-300 text-[11px] font-mono border border-gray-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={project.link}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-accent hover:text-accent-light transition-colors group/link"
                  >
                    <span>Lihat Dokumentasi / Topology</span>
                    <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                  </a>
                </div>

              </div>

            </div>
          </ScrollFade>
        ))}
      </div>
    </section>
  );
}