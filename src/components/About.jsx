import React from 'react';
import { Server, ShieldCheck, Database, Cpu, Layers, Code2 } from 'lucide-react';
import { engineeringFocus } from '../data/portfolioData';

export default function About() {
  const iconMap = {
    Server: Server,
    ShieldCheck: ShieldCheck,
    Database: Database,
    Cpu: Cpu,
    Layers: Layers,
    Code2: Code2
  };

  return (
    <section id='about' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-12'>
          <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
            <span>// 01. Profile & Focus</span>
          </div>
          <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
            B.Tech CSE • Backend & AI Integration
          </h2>
          <p className='text-gray-400 text-base sm:text-lg mt-3 leading-relaxed'>
            B.Tech student in Computer Science and Engineering at IMS Engineering College, specializing in Java, Backend Development, and AI Integration, with hands-on experience in Spring Boot, Spring AI, REST APIs, AI/LLM Integration, Data Structures and Algorithms, OOP, DBMS, Computer Networks.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
          <div className='lg:col-span-5 space-y-6'>
            <div className='p-6 rounded-xl bg-[#12171E] border border-[#232C3A] space-y-4'>
              <h3 className='text-lg font-bold text-white flex items-center gap-2'>
                <span className='w-2 h-2 rounded-full bg-red-500' />
                Engineering Profile
              </h3>
              <p className='text-sm text-gray-300 leading-relaxed'>
                Focusing on clean layered architectures, stateless security pipelines, relational and document database optimization, and intelligent AI orchestration with Spring AI.
              </p>
              <div className='pt-2 border-t border-[#232C3A] space-y-2 text-xs font-mono text-gray-400'>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>Education:</span>
                  <span className='text-gray-200'>B.Tech CSE, CGPA: 7.9</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>Core Backend:</span>
                  <span className='text-red-400'>Java • Spring Boot • REST APIs</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>Security & Auth:</span>
                  <span className='text-gray-200'>Spring Security • JWT • 2FA</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>AI & LLM:</span>
                  <span className='text-purple-400'>Spring AI • OpenAI • Gemini AI</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>DSA Record:</span>
                  <span className='text-emerald-400'>350+ Problems Solved</span>
                </div>
              </div>
            </div>

            <div className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] flex flex-wrap gap-2'>
              {[
                'Java',
                'Spring Boot',
                'Spring Security',
                'Spring AI',
                'REST APIs',
                'JWT',
                'MySQL & PostgreSQL',
                'MongoDB',
                'Docker',
                '350+ DSA Solved'
              ].map((badge) => (
                <span
                  key={badge}
                  className='px-2.5 py-1 rounded-md text-xs font-mono bg-[#161D26] text-gray-300 border border-[#232C3A]'
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className='lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4'>
            {engineeringFocus.map((focus, idx) => {
              const IconComponent = iconMap[focus.icon] || Server;
              return (
                <div
                  key={idx}
                  className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 hover:bg-[#161D26] transition-all group'
                >
                  <div className='w-9 h-9 rounded-lg bg-[#161D26] border border-red-500/20 group-hover:border-red-500/50 flex items-center justify-center text-red-500 mb-3.5 transition-colors'>
                    <IconComponent className='w-5 h-5' />
                  </div>
                  <h4 className='text-sm font-bold text-white mb-1.5 group-hover:text-red-400 transition-colors'>
                    {focus.title}
                  </h4>
                  <p className='text-xs text-gray-400 leading-relaxed'>
                    {focus.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}