import React from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className='bg-[#080B0E] border-t border-[#232C3A] py-12 text-gray-400 font-mono text-xs'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8'>
        <div className='flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#232C3A]/60'>
          <div className='flex items-center gap-3'>
            <div className='w-8 h-8 rounded bg-[#161D26] border border-red-500/30 flex items-center justify-center font-bold text-red-500'>
              NS
            </div>
            <div>
              <div className='font-bold text-white text-sm'>Navneet Sinha</div>
              <div className='text-[11px] text-gray-500'>Backend & Full-Stack Engineer</div>
            </div>
          </div>

          <div className='flex flex-wrap items-center justify-center gap-6 text-gray-300'>
            <a href={personalInfo.social.github} target='_blank' rel='noreferrer' className='hover:text-red-400 transition-colors'>GitHub</a>
            <a href={personalInfo.social.linkedin} target='_blank' rel='noreferrer' className='hover:text-red-400 transition-colors'>LinkedIn</a>
            <a href={personalInfo.social.leetcode} target='_blank' rel='noreferrer' className='hover:text-red-400 transition-colors'>LeetCode</a>
            <a href={personalInfo.social.email} className='hover:text-red-400 transition-colors'>Email</a>
            <button onClick={onOpenResume} className='hover:text-red-400 transition-colors cursor-pointer'>Resume</button>
          </div>

          <button
            onClick={scrollToTop}
            className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 text-gray-300 hover:text-white transition-all cursor-pointer'
            title='Back to Top'
          >
            <span>Top</span>
            <ArrowUp className='w-3.5 h-3.5 text-red-500' />
          </button>
        </div>

        <div className='flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[11px]'>
          <div>
            © 2026 Navneet Sinha. Engineered for high-performance backend systems.
          </div>
          <div className='flex items-center gap-2'>
            <span>Java • Spring Boot • Spring AI • Databases</span>
          </div>
        </div>
      </div>
    </footer>
  );
}