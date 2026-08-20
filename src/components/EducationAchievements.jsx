import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, ExternalLink, CheckCircle2 } from 'lucide-react';
import { educationData, achievementsData } from '../data/portfolioData';

export default function EducationAchievements() {
  return (
    <section id='education' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-12'>
          <div>
            <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
              <GraduationCap className='w-4 h-4' />
              <span>// 08. Academic Foundations</span>
            </div>
            <h2 className='text-3xl font-extrabold text-white tracking-tight mb-8'>
              Education
            </h2>
            <div className='space-y-6'>
              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  className='p-6 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/30 transition-all space-y-3'
                >
                  <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-1'>
                    <h3 className='text-lg font-bold text-white'>{edu.institution}</h3>
                    <span className='px-2.5 py-0.5 rounded text-xs font-mono font-bold bg-red-500/10 text-red-400 border border-red-500/30 self-start sm:self-auto'>
                      {edu.score}
                    </span>
                  </div>
                  <div className='text-sm font-semibold text-gray-300'>{edu.degree}</div>
                  <div className='flex items-center gap-4 text-xs font-mono text-gray-500'>
                    <span className='flex items-center gap-1'>
                      <Calendar className='w-3.5 h-3.5 text-red-500' />
                      {edu.period}
                    </span>
                    <span>•</span>
                    <span className='flex items-center gap-1'>
                      <MapPin className='w-3.5 h-3.5 text-gray-500' />
                      {edu.location}
                    </span>
                  </div>
                  <p className='text-xs text-gray-400 pt-2 border-t border-[#232C3A] leading-relaxed'>
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
              <Award className='w-4 h-4' />
              <span>// 09. Key Distinctions</span>
            </div>
            <h2 className='text-3xl font-extrabold text-white tracking-tight mb-8'>
              Key Achievements
            </h2>
            <div className='space-y-4'>
              {achievementsData.map((ach, idx) => (
                <div
                  key={idx}
                  className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/30 transition-all space-y-2'
                >
                  <div className='flex items-center justify-between gap-2'>
                    <h3 className='text-base font-bold text-white flex items-center gap-2'>
                      <CheckCircle2 className='w-4 h-4 text-red-500 shrink-0' />
                      {ach.title}
                    </h3>
                    <span className='px-2 py-0.5 rounded text-[10px] font-mono bg-[#161D26] text-gray-300 border border-[#232C3A]'>
                      {ach.badge}
                    </span>
                  </div>
                  <p className='text-xs text-gray-400 leading-relaxed pl-6'>
                    {ach.desc}
                  </p>
                  {ach.link && (
                    <div className='pl-6 pt-1'>
                      <a
                        href={ach.link}
                        target='_blank'
                        rel='noreferrer'
                        className='inline-flex items-center gap-1 text-xs font-mono text-red-400 hover:text-red-300'
                      >
                        <span>Verify Profile</span>
                        <ExternalLink className='w-3 h-3' />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}