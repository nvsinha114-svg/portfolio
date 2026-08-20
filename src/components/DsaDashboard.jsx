import React from 'react';
import { Code2, ExternalLink, BrainCircuit, Zap } from 'lucide-react';
import { dsaTopics, personalInfo } from '../data/portfolioData';

export default function DsaDashboard() {
  return (
    <section id='dsa' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4'>
          <div className='max-w-3xl'>
            <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
              <Code2 className='w-4 h-4' />
              <span>// 07. Algorithmic Rigor</span>
            </div>
            <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
              Data Structures & Algorithms Mastery
            </h2>
            <p className='text-gray-400 text-sm sm:text-base mt-2'>
              Demonstrated problem-solving track record across fundamental data structures, graph traversals, and dynamic programming optimization.
            </p>
          </div>

          <a
            href={personalInfo.social.leetcode}
            target='_blank'
            rel='noreferrer'
            className='inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#161D26] hover:bg-[#1C2532] text-amber-400 text-xs font-mono font-semibold border border-[#232C3A] hover:border-amber-400/40 transition-all self-start md:self-auto'
          >
            <span>View LeetCode Profile</span>
            <ExternalLink className='w-3.5 h-3.5' />
          </a>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10'>
          <div className='p-5 rounded-xl bg-[#12171E] border border-red-500/30 flex items-center justify-between'>
            <div>
              <span className='text-xs font-mono text-gray-400 uppercase'>Total Solved</span>
              <div className='text-3xl font-extrabold font-mono text-white mt-0.5'>200+</div>
              <span className='text-[11px] font-mono text-red-400'>LeetCode DSA</span>
            </div>
            <div className='w-12 h-12 rounded-xl bg-red-600/10 border border-red-500/30 flex items-center justify-center text-red-500'>
              <Zap className='w-6 h-6' />
            </div>
          </div>

          <div className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] flex items-center justify-between'>
            <div>
              <span className='text-xs font-mono text-gray-400 uppercase'>Primary Language</span>
              <div className='text-3xl font-extrabold font-mono text-white mt-0.5'>Java</div>
              <span className='text-[11px] font-mono text-gray-400'>Collections & Streams</span>
            </div>
            <div className='w-12 h-12 rounded-xl bg-[#161D26] border border-[#232C3A] flex items-center justify-center text-gray-300'>
              <Code2 className='w-6 h-6' />
            </div>
          </div>

          <div className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] flex items-center justify-between'>
            <div>
              <span className='text-xs font-mono text-gray-400 uppercase'>Complexity Discipline</span>
              <div className='text-2xl font-bold font-mono text-emerald-400 mt-1'>O(N) / O(Log N)</div>
              <span className='text-[11px] font-mono text-gray-400'>Time & Space Bound</span>
            </div>
            <div className='w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400'>
              <BrainCircuit className='w-6 h-6' />
            </div>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          {dsaTopics.map((topic, idx) => (
            <div
              key={idx}
              className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/30 hover:bg-[#161D26] transition-all'
            >
              <div className='flex items-center gap-2 mb-2'>
                <span className='w-2 h-2 rounded-full bg-red-500' />
                <h3 className='text-sm font-bold text-white'>
                  {topic.topic}
                </h3>
              </div>
              <p className='text-xs text-gray-400 leading-relaxed font-mono'>
                {topic.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}