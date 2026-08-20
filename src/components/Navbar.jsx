import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Architecture', href: '#architecture' },
    { name: 'AI Engineering', href: '#ai-engineering' },
    { name: 'Skills', href: '#skills' },
    { name: 'DSA', href: '#dsa' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={'fixed top-0 left-0 right-0 z-50 transition-all duration-200 ' + (
      scrolled 
        ? 'bg-[#0B0F13]/90 backdrop-blur-md border-b border-[#232C3A]/80 shadow-lg' 
        : 'bg-[#0B0F13]/60 backdrop-blur-sm border-b border-transparent'
    )}>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex items-center justify-between h-16'>
          <a href='#' className='flex items-center gap-3 group'>
            <div className='w-9 h-9 rounded-lg bg-[#161D26] border border-red-500/30 flex items-center justify-center font-mono font-bold text-red-500 group-hover:border-red-500 group-hover:bg-red-500/10 transition-all'>
              NS
            </div>
            <div className='flex flex-col'>
              <span className='font-semibold text-white tracking-tight flex items-center gap-1.5 text-sm sm:text-base'>
                Navneet Sinha
                <span className='inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse' title='Available for hire' />
              </span>
              <span className='text-[11px] font-mono text-gray-400'>Backend & Distributed Systems</span>
            </div>
          </a>

          <nav className='hidden lg:flex items-center gap-1 xl:gap-2'>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className='px-2.5 py-1.5 rounded-md text-xs xl:text-sm font-medium text-gray-300 hover:text-white hover:bg-[#161D26] transition-colors'
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className='hidden sm:flex items-center gap-2.5'>
            <a
              href={personalInfo.social.github}
              target='_blank'
              rel='noreferrer'
              className='p-2 text-gray-400 hover:text-white hover:bg-[#161D26] rounded-lg border border-transparent hover:border-[#232C3A] transition-all'
              aria-label='GitHub'
              title='GitHub Profile'
            >
              <GithubIcon className='w-4 h-4' />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target='_blank'
              rel='noreferrer'
              className='p-2 text-gray-400 hover:text-white hover:bg-[#161D26] rounded-lg border border-transparent hover:border-[#232C3A] transition-all'
              aria-label='LinkedIn'
              title='LinkedIn Profile'
            >
              <LinkedinIcon className='w-4 h-4' />
            </a>

            <button
              onClick={onOpenResume}
              className='flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm shadow-red-500/20 hover:shadow-red-500/40 transition-all cursor-pointer'
            >
              <FileText className='w-3.5 h-3.5' />
              <span>Resume</span>
            </button>
          </div>

          <div className='flex lg:hidden items-center gap-2'>
            <button
              onClick={onOpenResume}
              className='px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer'
            >
              Resume
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className='p-2 text-gray-400 hover:text-white hover:bg-[#161D26] rounded-lg focus:outline-none cursor-pointer'
              aria-label='Toggle menu'
            >
              {isOpen ? <X className='w-6 h-6' /> : <Menu className='w-6 h-6 text-red-500' />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className='lg:hidden bg-[#0B0F13]/98 border-b border-[#232C3A] px-4 pt-2 pb-6 space-y-2'>
          <div className='flex items-center justify-between py-2 border-b border-[#232C3A]/60 mb-2'>
            <span className='text-xs font-mono text-emerald-400 flex items-center gap-1.5'>
              <span className='w-2 h-2 rounded-full bg-emerald-400 animate-ping' />
              Open to Opportunities (2026)
            </span>
          </div>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className='block px-3 py-2 rounded-md text-sm font-medium text-gray-300 hover:text-white hover:bg-[#161D26]'
            >
              {link.name}
            </a>
          ))}
          <div className='pt-3 flex items-center gap-3'>
            <a
              href={personalInfo.social.github}
              target='_blank'
              rel='noreferrer'
              className='flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-[#161D26] border border-[#232C3A] text-xs font-mono text-gray-200'
            >
              <GithubIcon className='w-4 h-4' /> GitHub
            </a>
            <a
              href={personalInfo.social.linkedin}
              target='_blank'
              rel='noreferrer'
              className='flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-[#161D26] border border-[#232C3A] text-xs font-mono text-gray-200'
            >
              <LinkedinIcon className='w-4 h-4' /> LinkedIn
            </a>
          </div>
        </div>
      )}
    </header>
  );
}