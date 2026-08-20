import React from 'react';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id='experience' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-14'>
          <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
            <span>// 02. Work Experience</span>
          </div>
          <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
            Industry Internship & Backend Track
          </h2>
          <p className='text-gray-400 text-sm sm:text-base mt-2'>
            Practical backend engineering experience focusing on production APIs, NoSQL document architecture, and scalable request handling.
          </p>
        </div>

        <div className='relative border-l-2 border-[#232C3A] ml-3 sm:ml-6 space-y-10'>
          {experienceData.map((exp, idx) => (
            <div key={idx} className='relative pl-6 sm:pl-8 group'>
              <div className='absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#0B0F13] border-2 border-red-500 group-hover:bg-red-500 transition-colors shadow-sm shadow-red-500/50' />
              <div className='rounded-xl bg-[#12171E] border border-[#232C3A] p-6 sm:p-7 hover:border-red-500/40 transition-all shadow-lg'>
                <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#232C3A]'>
                  <div>
                    <div className='flex items-center gap-2'>
                      <h3 className='text-xl font-bold text-white'>{exp.role}</h3>
                      <span className='px-2 py-0.5 rounded text-[11px] font-mono bg-red-500/10 text-red-400 border border-red-500/20'>
                        {exp.type}
                      </span>
                    </div>
                    <div className='text-base font-semibold text-gray-300 mt-0.5'>
                      {exp.company}
                    </div>
                  </div>

                  <div className='flex items-center gap-3 text-xs font-mono text-gray-400'>
                    <span className='flex items-center gap-1'>
                      <Calendar className='w-3.5 h-3.5 text-red-500' />
                      {exp.period}
                    </span>
                    <span>•</span>
                    <span className='flex items-center gap-1'>
                      <MapPin className='w-3.5 h-3.5 text-gray-500' />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className='py-4 space-y-3'>
                  <p className='text-sm text-gray-300'>{exp.description}</p>
                  <ul className='space-y-2.5'>
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className='flex items-start gap-2.5 text-xs sm:text-sm text-gray-400 leading-relaxed'>
                        <CheckCircle2 className='w-4 h-4 text-red-500 shrink-0 mt-0.5' />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='pt-4 border-t border-[#232C3A] flex flex-wrap items-center gap-2'>
                  <span className='text-xs font-mono text-gray-500 mr-2'>Tech Stack:</span>
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className='px-2.5 py-1 rounded bg-[#161D26] text-xs font-mono text-gray-300 border border-[#232C3A]'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}