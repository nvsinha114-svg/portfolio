import React from 'react';
import { X, Download, Printer, Mail, Phone, Globe } from 'lucide-react';
import { GithubIcon, LeetCodeIcon } from './Icons';
import {
  personalInfo,
  experienceData,
  projectsData,
  skillsData,
  educationData,
  achievementsData
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className='fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn'>
      <div className='relative w-full max-w-4xl bg-[#12171E] border border-[#232C3A] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]'>

        {/* Header */}
        <div className='px-6 py-4 bg-[#161D26] border-b border-[#232C3A] flex items-center justify-between no-print'>
          <div className='flex items-center gap-2 font-mono text-sm text-white'>
            <span className='w-2.5 h-2.5 rounded-full bg-red-500' />
            <span className='font-bold'>Navneet_Sinha_Resume.pdf</span>
          </div>

          <div className='flex items-center gap-3'>
            <button
              onClick={handlePrint}
              className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#232C3A] hover:bg-[#2D3748] text-xs font-mono text-gray-200 transition-colors cursor-pointer'
              title='Print / Save as PDF'
            >
              <Printer className='w-3.5 h-3.5' />
              <span>Print / PDF</span>
            </button>

            <a
              href='mailto:nvsinha114@gmail.com?subject=Resume%20Request%20-%20Navneet%20Sinha'
              className='flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-xs font-mono text-white font-semibold shadow-sm transition-colors'
            >
              <Download className='w-3.5 h-3.5' />
              <span>Request Copy</span>
            </a>

            <button
              onClick={onClose}
              className='p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[#232C3A] transition-colors cursor-pointer'
              aria-label='Close modal'
            >
              <X className='w-5 h-5' />
            </button>
          </div>
        </div>

        {/* Resume Content */}
        <div className='p-6 sm:p-10 overflow-y-auto space-y-6 text-gray-200 bg-[#0E131A] font-sans'>

          {/* Personal Information */}
          <div className='text-center pb-6 border-b border-[#232C3A] space-y-2'>
            <h1 className='text-3xl font-extrabold text-white tracking-tight'>
              Navneet Sinha
            </h1>

            <div className='flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-gray-400'>

              {/* Phone */}
              <span className='flex items-center gap-1'>
                <Phone className='w-3.5 h-3.5 text-red-400' />
                6362154932
              </span>

              <span>|</span>

              {/* Email */}
              <span className='flex items-center gap-1'>
                <Mail className='w-3.5 h-3.5 text-red-400' />
                nvsinha114@gmail.com
              </span>

              <span>|</span>

              {/* GitHub */}
              <a
                href={personalInfo.social.github}
                target='_blank'
                rel='noreferrer'
                className='flex items-center gap-1 hover:text-white text-gray-300'
              >
                <GithubIcon className='w-3.5 h-3.5 text-red-400' />
                github
              </a>

              <span>|</span>

              {/* LeetCode */}
              <a
                href={personalInfo.social.leetcode}
                target='_blank'
                rel='noreferrer'
                className='flex items-center gap-1 hover:text-white text-gray-300'
              >
                <LeetCodeIcon className='w-3.5 h-3.5 text-red-400' />
                leetcode
              </a>

              <span>|</span>

              {/* Portfolio */}
              <a
                href={personalInfo.social.portfolio}
                target='_blank'
                rel='noreferrer'
                className='flex items-center gap-1 hover:text-white text-gray-300'
              >
                <Globe className='w-3.5 h-3.5 text-red-400' />
                portfolio
              </a>

            </div>
          </div>

          {/* Summary */}
          <div className='space-y-1.5'>
            <h2 className='text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#232C3A] pb-1'>
              Summary
            </h2>

            <p className='text-xs sm:text-sm text-gray-300 leading-relaxed'>
              B.Tech student in Computer Science and Engineering, specializing
              in Java, Backend Development, and AI Integration, with hands-on
              experience in Spring Boot, Spring AI, REST APIs, AI/LLM
              Integration, Data Structures and Algorithms, OOP, DBMS, and
              Computer Networks.
            </p>
          </div>

          {/* Experience */}
          <div className='space-y-3'>
            <h2 className='text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#232C3A] pb-1'>
              Experience
            </h2>

            {experienceData.map((exp, i) => (
              <div key={i} className='space-y-1'>

                <div className='flex justify-between items-baseline text-xs sm:text-sm'>
                  <span className='font-bold text-white'>
                    {exp.company}
                  </span>

                  <span className='font-mono text-gray-400'>
                    {exp.period}
                  </span>
                </div>

                <div className='text-xs italic text-gray-300'>
                  {exp.role}
                </div>

                <ul className='list-disc list-inside text-xs text-gray-400 space-y-1 pt-1'>
                  {exp.highlights.map((h, hIdx) => (
                    <li
                      key={hIdx}
                      className='leading-relaxed'
                    >
                      {h}
                    </li>
                  ))}
                </ul>

              </div>
            ))}
          </div>

          {/* Skills */}
          <div className='space-y-2'>
            <h2 className='text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#232C3A] pb-1'>
              Skills
            </h2>

            <div className='text-xs space-y-1 text-gray-300'>

              <div>
                <strong className='text-white'>
                  Programming Languages:
                </strong>{' '}
                Java, Python, SQL, C
              </div>

              <div>
                <strong className='text-white'>
                  Backend Development:
                </strong>{' '}
                Spring Boot, Spring Security, Spring AI, REST APIs, JWT, RBAC
              </div>

              <div>
                <strong className='text-white'>
                  AI & LLM:
                </strong>{' '}
                Spring AI, OpenAI API, Google Gemini AI, AI/LLM Integration
              </div>

              <div>
                <strong className='text-white'>
                  Databases:
                </strong>{' '}
                MongoDB, MySQL, PostgreSQL
              </div>

              <div>
                <strong className='text-white'>
                  Tools & Technologies:
                </strong>{' '}
                Git, GitHub, Docker, Linux, Maven, Postman, Vercel, Render
              </div>

              <div>
                <strong className='text-white'>
                  Core CS:
                </strong>{' '}
                Data Structures & Algorithms, OOP, DBMS, Computer Networks,
                Operating Systems
              </div>

            </div>
          </div>

          {/* Projects */}
          <div className='space-y-4'>
            <h2 className='text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#232C3A] pb-1'>
              Projects
            </h2>

            {projectsData.map((p, pIdx) => (
              <div
                key={pIdx}
                className='space-y-1 text-xs sm:text-sm'
              >

                <div className='flex justify-between items-baseline'>
                  <span className='font-bold text-white'>
                    {p.title}
                  </span>

                  <span className='font-mono text-xs text-emerald-400 font-semibold'>
                    Live / Production
                  </span>
                </div>

                <ul className='list-disc list-inside text-xs text-gray-400 space-y-1 pt-1'>
                  <li>
                    {p.summary}
                  </li>

                  <li>
                    Architecture highlights:{' '}
                    {p.architecture.security || p.architecture.auth}
                    {' | '}
                    {p.architecture.processing || p.architecture.aiEngine}
                  </li>
                </ul>

              </div>
            ))}
          </div>

          {/* Education */}
          <div className='space-y-3'>
            <h2 className='text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#232C3A] pb-1'>
              Education
            </h2>

            {educationData.map((ed, eIdx) => (
              <div
                key={eIdx}
                className='flex justify-between items-baseline text-xs'
              >

                <div>
                  <div className='font-bold text-white'>
                    {ed.institution}
                  </div>

                  <div className='text-gray-400'>
                    {ed.degree}, {ed.score}
                  </div>
                </div>

                <div className='font-mono text-gray-400'>
                  {ed.period}
                </div>

              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className='space-y-1.5'>
            <h2 className='text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#232C3A] pb-1'>
              Achievements
            </h2>

            <ul className='list-disc list-inside text-xs text-gray-300 space-y-1'>
              {achievementsData.map((ach, aIdx) => (
                <li key={aIdx}>
                  {ach.title} ({ach.category})
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}