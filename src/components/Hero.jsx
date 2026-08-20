import React from 'react';
import { ArrowRight, FileText, Terminal as TerminalIcon, Layers, CheckCircle2, Cpu, Database, Server } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero({ onOpenResume, onScrollToTerminal }) {
  return (
    <section className='relative min-h-[92vh] pt-28 pb-16 flex items-center justify-center bg-grid-pattern overflow-hidden'>
      <div className='absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none' />
      <div className='absolute top-1/3 right-10 w-[300px] h-[300px] bg-red-500/5 rounded-full blur-[100px] pointer-events-none' />

      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10'>
        <div className='grid grid-cols-1 lg:grid-cols-12 gap-12 items-center'>
          <div className='lg:col-span-7 space-y-6 text-left'>
            <div className='inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161D26] border border-red-500/30 text-xs font-mono text-gray-300 shadow-sm'>
              <span className='flex h-2 w-2 relative'>
                <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75'></span>
                <span className='relative inline-flex rounded-full h-2 w-2 bg-emerald-500'></span>
              </span>
              <span className='text-gray-200 font-medium'>Open to Opportunities</span>
              <span className='text-gray-500'>•</span>
              <span className='text-red-400 font-semibold'>Backend / SDE Roles</span>
            </div>

            <div className='space-y-2'>
              <h1 className='text-4xl sm:text-5xl xl:text-6xl font-extrabold text-white tracking-tight leading-tight'>
                Navneet Sinha
              </h1>
              <h2 className='text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-400 to-gray-200'>
                Backend & Full-Stack Engineer
              </h2>
            </div>

            <div className='flex flex-wrap gap-2 text-xs sm:text-sm font-mono text-red-400 font-medium'>
              <span className='px-2.5 py-1 rounded bg-[#161D26] border border-[#232C3A]'>Java</span>
              <span className='px-2.5 py-1 rounded bg-[#161D26] border border-[#232C3A]'>Spring Boot</span>
              <span className='px-2.5 py-1 rounded bg-[#161D26] border border-[#232C3A]'>Spring AI</span>
              <span className='px-2.5 py-1 rounded bg-[#161D26] border border-[#232C3A]'>REST APIs</span>
              <span className='px-2.5 py-1 rounded bg-[#161D26] border border-[#232C3A]'>Databases</span>
            </div>

            <p className='text-base sm:text-lg text-gray-300 leading-relaxed max-w-2xl'>
              Specialized in architecting high-performance Java & Spring Boot backend systems, resilient microservices, stateless JWT authentication pipelines, and integrating intelligent AI services into production applications.
            </p>

            <div className='pt-2 flex flex-wrap items-center gap-3.5'>
              <a
                href='#projects'
                className='inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-lg shadow-red-600/25 transition-all group'
              >
                <span>View Projects</span>
                <ArrowRight className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
              </a>

              <button
                onClick={onOpenResume}
                className='inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#161D26] hover:bg-[#1C2532] text-gray-100 text-sm font-semibold border border-[#232C3A] hover:border-red-500/40 transition-all cursor-pointer'
              >
                <FileText className='w-4 h-4 text-red-400' />
                <span>View Resume</span>
              </button>

              <button
                onClick={onScrollToTerminal}
                className='inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-[#12171E] hover:bg-[#161D26] text-gray-300 text-sm font-mono border border-[#232C3A] hover:border-red-500/40 transition-all cursor-pointer'
                title='Launch NavneetOS CLI Terminal'
              >
                <TerminalIcon className='w-4 h-4 text-red-400' />
                <span>NavneetOS CLI</span>
              </button>
            </div>

            <div className='flex items-center gap-4 pt-1 text-sm text-gray-400'>
              <span className='text-xs font-mono uppercase tracking-wider text-gray-500'>Profiles:</span>
              <a
                href={personalInfo.social.github}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1.5 hover:text-white transition-colors'
              >
                <GithubIcon className='w-4 h-4 text-gray-300' />
                <span className='text-xs font-mono'>GitHub</span>
              </a>
              <a
                href={personalInfo.social.linkedin}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1.5 hover:text-white transition-colors'
              >
                <LinkedinIcon className='w-4 h-4 text-sky-400' />
                <span className='text-xs font-mono'>LinkedIn</span>
              </a>
              <a
                href={personalInfo.social.leetcode}
                target='_blank'
                rel='noreferrer'
                className='inline-flex items-center gap-1.5 hover:text-white transition-colors'
              >
                <LeetCodeIcon className='w-4 h-4 text-amber-400' />
                <span className='text-xs font-mono'>LeetCode</span>
              </a>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4'>
              {personalInfo.stats.map((item, idx) => (
                <div key={idx} className='p-3 rounded-lg bg-[#12171E] border border-[#232C3A] hover:border-red-500/30 transition-all'>
                  <div className='text-xl sm:text-2xl font-bold font-mono text-white flex items-center gap-1'>
                    <span className='text-red-500'>#</span>{item.value}
                  </div>
                  <div className='text-[11px] font-medium text-gray-400 truncate mt-0.5'>{item.label}</div>
                  <div className='text-[10px] font-mono text-red-400 truncate'>{item.highlight}</div>
                </div>
              ))}
            </div>
          </div>

          <div className='lg:col-span-5'>
            <div className='rounded-xl bg-[#12171E] border border-[#232C3A] p-5 shadow-2xl relative overflow-hidden group hover:border-red-500/30 transition-all'>
              <div className='flex items-center justify-between pb-4 border-b border-[#232C3A]'>
                <div className='flex items-center gap-2'>
                  <div className='w-3 h-3 rounded-full bg-red-500/80' />
                  <div className='w-3 h-3 rounded-full bg-amber-500/80' />
                  <div className='w-3 h-3 rounded-full bg-emerald-500/80' />
                  <span className='ml-2 text-xs font-mono text-gray-400'>system-health.spring.io</span>
                </div>
                <span className='px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'>
                  STATUS: 200 OK
                </span>
              </div>

              <div className='py-4 space-y-3 font-mono text-xs'>
                <div className='p-2.5 rounded-lg bg-[#161D26] border border-[#232C3A] flex items-center justify-between'>
                  <div className='flex items-center gap-2'>
                    <Layers className='w-4 h-4 text-sky-400' />
                    <span className='text-gray-200'>React Client & Edge</span>
                  </div>
                  <span className='text-[10px] text-gray-400'>Vercel CDN</span>
                </div>

                <div className='flex justify-center text-red-500'>
                  <span className='text-xs'>↓ HTTPS / REST (Stateless JWT)</span>
                </div>

                <div className='p-3 rounded-lg bg-[#1A222E] border border-red-500/40 shadow-sm relative'>
                  <div className='flex items-center justify-between mb-1.5'>
                    <div className='flex items-center gap-2'>
                      <Server className='w-4 h-4 text-red-500' />
                      <span className='text-white font-semibold'>Spring Boot 3 Core</span>
                    </div>
                    <span className='text-[10px] text-red-400 bg-red-500/10 px-1.5 py-0.5 rounded'>Java 17/21</span>
                  </div>
                  <div className='text-[11px] text-gray-400 pl-6 space-y-0.5'>
                    <div>• Spring Security & RBAC Filter Chain</div>
                    <div>• Controller → Service → JPA / Aggregations</div>
                    <div>• Spring AI Prompt & Schema Pipeline</div>
                  </div>
                </div>

                <div className='flex justify-between px-6 text-gray-500 text-[10px]'>
                  <span>↙ ACID Relational</span>
                  <span>↘ Intelligent LLM</span>
                </div>

                <div className='grid grid-cols-2 gap-2'>
                  <div className='p-2.5 rounded-lg bg-[#161D26] border border-[#232C3A]'>
                    <div className='flex items-center gap-1.5 text-amber-400 mb-1'>
                      <Database className='w-3.5 h-3.5' />
                      <span className='font-semibold text-[11px]'>Databases</span>
                    </div>
                    <div className='text-[10px] text-gray-400'>MySQL • MongoDB</div>
                  </div>

                  <div className='p-2.5 rounded-lg bg-[#161D26] border border-[#232C3A]'>
                    <div className='flex items-center gap-1.5 text-purple-400 mb-1'>
                      <Cpu className='w-3.5 h-3.5' />
                      <span className='font-semibold text-[11px]'>Spring AI Layer</span>
                    </div>
                    <div className='text-[10px] text-gray-400'>Gemini & OpenAI</div>
                  </div>
                </div>
              </div>

              <div className='pt-3 border-t border-[#232C3A] flex items-center justify-between text-[11px] font-mono text-gray-400'>
                <span>Latency: ~45ms</span>
                <span className='text-emerald-400 flex items-center gap-1'>
                  <CheckCircle2 className='w-3.5 h-3.5' /> High Availability
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}