import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ProjectItem } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  return (
    <section id="projects" className="w-full bg-[#050508] py-24 sm:py-32 px-4 sm:px-8 flex flex-col items-center select-none relative overflow-hidden">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="w-full max-w-6xl mb-16 sm:mb-24 z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div>
          <p className="text-pink-500 uppercase tracking-wider text-sm font-semibold mb-4">
            Our Portfolio
          </p>
          <h2 className="text-white text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-tight">
            Projects <br />
            We've Crafted
          </h2>
        </div>
      </div>

      {/* Grid Container */}
      <div className="w-full max-w-6xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id || idx}
              onClick={() => onSelectProject(project)}
              className="relative overflow-hidden rounded-2xl border border-white/5 group cursor-pointer h-[320px] flex flex-col transition-all duration-300 hover:-translate-y-2 hover:border-pink-500/30 hover:shadow-[0_0_30px_rgba(236,72,153,0.15)]"
              style={{ 
                background: 'linear-gradient(180deg, rgba(10,10,14,1) 0%, rgba(20,12,24,1) 60%, rgba(110,20,70,0.8) 100%)'
              }}
            >
              {/* Highlight at the very bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-pink-600 to-purple-600 opacity-80" />

              <div className="p-8 flex flex-col h-full z-10">
                {/* Number */}
                <span className="text-pink-500 text-3xl font-bold mb-auto">
                  {project.id}
                </span>

                {/* Text Content */}
                <div className="mt-8">
                  <h3 className="text-white text-xl font-medium mb-3">
                    {project.name}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed line-clamp-3">
                    {project.tagline}
                  </p>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
};
