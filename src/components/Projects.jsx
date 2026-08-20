import React from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';

export default function Projects({ onSelectProject }) {
  return (
    <section id='projects' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4'>
          <div className='max-w-2xl'>
            <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
              <span>// 03. Production Systems</span>
            </div>
            <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
              Featured Backend & Full-Stack Projects
            </h2>
            <p className='text-gray-400 text-sm sm:text-base mt-2'>
              Architected and built with Java, Spring Boot, Spring AI, relational/NoSQL databases, and cloud edge deployments.
            </p>
          </div>
          <div className='text-xs font-mono text-gray-500'>
            Click cards for deep architectural specifications & design notes
          </div>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {projectsData.map((project) => (
            <div
              key={project.id}
              className='rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 shadow-xl group'
            >
              <div>
                <div className='flex items-center justify-between gap-2 mb-4'>
                  <div className='flex items-center gap-2'>
                    <span className='px-2.5 py-1 rounded text-[11px] font-mono bg-red-500/10 text-red-400 border border-red-500/30'>
                      {project.category}
                    </span>
                    <span className='px-2 py-0.5 rounded text-[10px] font-mono bg-[#161D26] text-gray-400 border border-[#232C3A]'>
                      {project.period}
                    </span>
                  </div>

                  <div className='flex items-center gap-2'>
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='p-1.5 rounded-lg bg-[#161D26] text-gray-400 hover:text-white hover:bg-[#232C3A] transition-colors'
                        title='GitHub Repository'
                      >
                        <GithubIcon className='w-4 h-4' />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target='_blank'
                        rel='noreferrer'
                        className='flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm transition-all'
                        title='Live Production Demo'
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className='w-3.5 h-3.5' />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className='text-xl sm:text-2xl font-bold text-white group-hover:text-red-400 transition-colors'>
                  {project.title}
                </h3>
                <p className='text-xs font-mono text-gray-400 mt-1 mb-4'>
                  {project.subtitle}
                </p>

                <p className='text-sm text-gray-300 leading-relaxed mb-6'>
                  {project.summary}
                </p>

                <div className='space-y-3 mb-6'>
                  <div className='p-3.5 rounded-lg bg-[#161D26] border border-[#232C3A] text-xs'>
                    <span className='text-red-400 font-bold font-mono block mb-1'>Problem Space:</span>
                    <span className='text-gray-400'>{project.problem}</span>
                  </div>
                  <div className='p-3.5 rounded-lg bg-[#161D26] border border-[#232C3A] text-xs'>
                    <span className='text-emerald-400 font-bold font-mono block mb-1'>Engineered Solution:</span>
                    <span className='text-gray-400'>{project.solution}</span>
                  </div>
                </div>

                <div className='p-4 rounded-lg bg-[#0E131A] border border-[#232C3A] mb-6 space-y-2 text-xs font-mono'>
                  <div className='text-gray-400 font-semibold text-[11px] uppercase tracking-wider text-red-500'>
                    Architecture Highlights:
                  </div>
                  <div className='text-gray-300 truncate'>• <span className='text-gray-500'>Auth:</span> {project.architecture.security || project.architecture.auth}</div>
                  <div className='text-gray-300 truncate'>• <span className='text-gray-500'>Data:</span> {project.architecture.persistence || project.architecture.database}</div>
                  <div className='text-gray-300 truncate'>• <span className='text-gray-500'>AI:</span> {project.architecture.processing || project.architecture.aiEngine}</div>
                </div>

                <div className='flex flex-wrap gap-1.5 mb-6'>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className='px-2 py-0.5 rounded text-[11px] font-mono bg-[#161D26] text-gray-300 border border-[#232C3A]'
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onSelectProject(project)}
                className='w-full py-2.5 rounded-lg bg-[#161D26] hover:bg-[#1C2532] text-xs font-mono text-gray-200 hover:text-white border border-[#232C3A] hover:border-red-500/40 flex items-center justify-center gap-1.5 transition-all cursor-pointer'
              >
                <span>View Full Architecture & Key Decisions</span>
                <ChevronRight className='w-4 h-4 text-red-500' />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}