import React from 'react';
import { Server, ShieldCheck, Database, Cpu, Layers, Code2 } from 'lucide-react';
import { personalInfo, engineeringFocus } from '../data/portfolioData';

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
            Engineering Rigorous Backend Systems
          </h2>
          <p className='text-gray-400 text-base sm:text-lg mt-3 leading-relaxed'>
            I am a Computer Science & Engineering student at IMS Engineering College with a strong focus on core backend engineering, distributed API architectures, database performance, and production AI integration.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-8 items-start'>
          <div className='lg:col-span-5 space-y-6'>
            <div className='p-6 rounded-xl bg-[#12171E] border border-[#232C3A] space-y-4'>
              <h3 className='text-lg font-bold text-white flex items-center gap-2'>
                <span className='w-2 h-2 rounded-full bg-red-500' />
                Technical Identity
              </h3>
              <p className='text-sm text-gray-300 leading-relaxed'>
                Rather than treating backend merely as simple CRUD wrappers, I emphasize structured design patterns, stateless security pipelines, relational/document database optimization, and resilient third-party AI orchestrations.
              </p>
              <div className='pt-2 border-t border-[#232C3A] space-y-2 text-xs font-mono text-gray-400'>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>Degree:</span>
                  <span className='text-gray-200'>B.Tech Computer Science & Eng.</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>Core Stack:</span>
                  <span className='text-red-400'>Java / Spring Boot / MySQL</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>Security Model:</span>
                  <span className='text-gray-200'>JWT + HTTP-Only Cookies + RBAC</span>
                </div>
                <div className='flex items-center justify-between'>
                  <span className='text-gray-500'>DSA Foundation:</span>
                  <span className='text-emerald-400'>150+ LeetCode Solved</span>
                </div>
              </div>
            </div>

            <div className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] flex flex-wrap gap-2'>
              {[
                'Spring Boot 3',
                'Spring Security',
                'Spring AI',
                'RESTful APIs',
                'MySQL & MongoDB',
                'JWT Authentication',
                '150+ LeetCode DSA'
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