import React from 'react';
import { X, ExternalLink, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className='fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn'>
      <div className='relative w-full max-w-3xl bg-[#12171E] border border-[#232C3A] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]'>
        <div className='px-6 py-4 bg-[#161D26] border-b border-[#232C3A] flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <span className='w-2.5 h-2.5 rounded-full bg-red-500' />
            <span className='text-sm font-mono font-bold text-white'>System Specification</span>
          </div>
          <button
            onClick={onClose}
            className='p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#232C3A] transition-colors cursor-pointer'
          >
            <X className='w-5 h-5' />
          </button>
        </div>

        <div className='p-6 sm:p-8 overflow-y-auto space-y-6 text-gray-300 text-sm'>
          <div>
            <div className='flex items-center gap-2 mb-1 text-xs font-mono text-red-400'>
              <span>{project.category}</span>
              <span>•</span>
              <span>{project.period}</span>
            </div>
            <h2 className='text-2xl font-bold text-white'>{project.title}</h2>
            <p className='text-xs font-mono text-gray-400 mt-1'>{project.subtitle}</p>
          </div>

          <p className='text-gray-300 leading-relaxed'>{project.summary}</p>

          <div className='space-y-3'>
            <h3 className='text-xs font-mono font-bold uppercase tracking-wider text-red-500'>
              Architectural Topology:
            </h3>
            <div className='p-4 rounded-xl bg-[#0E131A] border border-[#232C3A] space-y-2 font-mono text-xs'>
              {Object.entries(project.architecture).map(([key, val]) => (
                <div key={key} className='flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-2'>
                  <span className='text-red-400 uppercase text-[10px] w-24 shrink-0 font-bold'>{key}:</span>
                  <span className='text-gray-300'>{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className='space-y-3'>
            <h3 className='text-xs font-mono font-bold uppercase tracking-wider text-emerald-400'>
              Key Engineering Decisions:
            </h3>
            <div className='space-y-2'>
              {project.keyDecisions.map((dec, idx) => (
                <div key={idx} className='flex items-start gap-2 text-xs text-gray-300'>
                  <CheckCircle2 className='w-4 h-4 text-emerald-400 shrink-0 mt-0.5' />
                  <span>{dec}</span>
                </div>
              ))}
            </div>
          </div>

          <div className='pt-4 border-t border-[#232C3A] flex flex-wrap gap-1.5'>
            {project.tags.map((t) => (
              <span key={t} className='px-2.5 py-1 rounded bg-[#161D26] text-xs font-mono text-gray-300 border border-[#232C3A]'>
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className='px-6 py-4 bg-[#161D26] border-t border-[#232C3A] flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target='_blank'
                rel='noreferrer'
                className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#232C3A] hover:bg-[#2D3748] text-xs font-mono text-gray-200 transition-colors'
              >
                <GithubIcon className='w-3.5 h-3.5' />
                <span>Repository</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target='_blank'
                rel='noreferrer'
                className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-mono text-white font-semibold transition-colors'
              >
                <ExternalLink className='w-3.5 h-3.5' />
                <span>Live Website</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className='px-4 py-1.5 rounded-lg text-xs font-mono bg-[#232C3A] text-gray-300 hover:text-white cursor-pointer'
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}