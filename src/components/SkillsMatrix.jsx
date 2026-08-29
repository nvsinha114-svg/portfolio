import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

export default function SkillsMatrix() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'languages', label: 'Languages' },
    { id: 'backend', label: 'Backend' },
    { id: 'ai', label: 'AI & LLM' },
    { id: 'databases', label: 'Databases' },
    { id: 'tools', label: 'Tools' },
    { id: 'cloud', label: 'Cloud' }
  ];

  const getFilteredSkills = () => {
    let items = [];
    if (activeCategory === 'all') {
      Object.keys(skillsData).forEach((catKey) => {
        skillsData[catKey].forEach((skill) => {
          items.push({ ...skill, category: catKey });
        });
      });
    } else {
      (skillsData[activeCategory] || []).forEach((skill) => {
        items.push({ ...skill, category: activeCategory });
      });
    }

    if (!searchQuery.trim()) return items;

    const q = searchQuery.toLowerCase();
    return items.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.level.toLowerCase().includes(q) ||
        (s.projects && s.projects.some((p) => p.toLowerCase().includes(q)))
    );
  };

  const filtered = getFilteredSkills();

  return (
    <section id='skills' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-12'>
          <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
            <span>// 06. Technical Arsenal</span>
          </div>
          <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
            Skills & Competencies
          </h2>
          <p className='text-gray-400 text-sm sm:text-base mt-2'>
            Directly mapped to verified backend and full-stack implementations across Java, Spring Boot, Spring AI, databases, and cloud infrastructure.
          </p>
        </div>

        <div className='flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8'>
          <div className='flex flex-wrap items-center gap-1.5'>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={'px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ' + (
                  activeCategory === cat.id
                    ? 'bg-red-600 text-white font-semibold shadow-sm shadow-red-600/30'
                    : 'bg-[#12171E] text-gray-400 hover:text-white border border-[#232C3A] hover:bg-[#161D26]'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className='relative min-w-[260px]'>
            <Search className='w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2' />
            <input
              type='text'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search skills or applications...'
              className='w-full pl-9 pr-4 py-2 bg-[#12171E] border border-[#232C3A] rounded-lg text-xs font-mono text-white placeholder:text-gray-600 focus:outline-none focus:border-red-500/50'
            />
          </div>
        </div>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
          {filtered.map((skill, idx) => (
            <div
              key={idx}
              className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 hover:bg-[#161D26] transition-all flex flex-col justify-between group'
            >
              <div>
                <div className='flex items-center justify-between gap-2 mb-2'>
                  <h3 className='text-base font-bold text-white group-hover:text-red-400 transition-colors'>
                    {skill.name}
                  </h3>
                  <span className='px-2 py-0.5 rounded text-[10px] font-mono bg-[#161D26] text-red-400 border border-red-500/20'>
                    {skill.level}
                  </span>
                </div>

                {skill.projects && skill.projects.length > 0 && (
                  <div className='mt-3 pt-3 border-t border-[#232C3A]/60'>
                    <div className='text-[10px] font-mono text-gray-500 mb-1.5 uppercase'>Applied in:</div>
                    <div className='flex flex-wrap gap-1'>
                      {skill.projects.map((proj) => (
                        <span
                          key={proj}
                          className='px-2 py-0.5 rounded bg-[#0E131A] text-[10px] font-mono text-gray-300 border border-[#232C3A]'
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}