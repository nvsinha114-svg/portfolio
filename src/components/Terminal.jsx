import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Copy, Check, RefreshCw } from 'lucide-react';
import { personalInfo, experienceData, projectsData, skillsData, educationData } from '../data/portfolioData';

export default function Terminal({ onOpenResume }) {
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState([
    { type: 'system', content: 'NavneetOS v2.4.0 (x86_64-backend-core) initialized.' },
    { type: 'system', content: 'Type "help" to view available commands or try simulated API calls like "curl /api/projects".' }
  ]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState([]);

  const inputRef = useRef(null);
  const terminalEndRef = useRef(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const quickCommands = [
    'help',
    'whoami',
    'curl /api/projects',
    'curl /api/skills',
    'curl /api/experience',
    'curl /api/health',
    'get resume',
    'clear'
  ];

  const handleCommand = (cmdText) => {
    const rawCmd = (cmdText !== undefined ? cmdText : input).trim();
    if (!rawCmd) return;

    setCommandHistory((prev) => [...prev, rawCmd]);
    setHistoryIndex(-1);

    const parts = rawCmd.split(' ');
    const mainCmd = parts[0].toLowerCase();
    const subCmd = parts.slice(1).join(' ').toLowerCase();

    const newEntries = [{ type: 'user', content: rawCmd }];

    switch (mainCmd) {
      case 'help':
        newEntries.push({
          type: 'output',
          content: [
            'Available CLI Commands:',
            '  help                 - Display this help manual',
            '  whoami               - Output developer identity & core bio',
            '  projects             - List featured backend & full-stack projects',
            '  skills               - Dump structured skills matrix',
            '  experience           - Show TechPotli backend internship details',
            '  education            - Display university & academic credentials',
            '  leetcode             - Show DSA problem-solving statistics',
            '  contact              - Show contact email, phone, and profiles',
            '  resume / get resume  - Open interactive resume modal',
            '  clear                - Clear terminal screen buffer',
            '',
            'Simulated Backend REST APIs (cURL):',
            '  curl /api/projects   - GET /api/v1/projects JSON response',
            '  curl /api/skills     - GET /api/v1/skills JSON response',
            '  curl /api/experience - GET /api/v1/experience JSON response',
            '  curl /api/health     - GET /actuator/health system status'
          ].join('\n')
        });
        break;

      case 'whoami':
        newEntries.push({
          type: 'output',
          content: [
            'Name: ' + personalInfo.name,
            'Role: ' + personalInfo.tagline,
            'Focus: ' + personalInfo.subheading,
            'Status: ' + personalInfo.status + ' (' + personalInfo.statusDescription + ')',
            'Summary: ' + personalInfo.bio
          ].join('\n')
        });
        break;

      case 'projects':
        newEntries.push({
          type: 'output',
          content: projectsData.map((p, i) => 
            '[' + (i+1) + '] ' + p.title + '\n    Category: ' + p.category + '\n    Stack: ' + p.tags.join(', ') + '\n    Summary: ' + p.summary + '\n'
          ).join('\n')
        });
        break;

      case 'skills':
        newEntries.push({
          type: 'output',
          content: [
            'TECHNICAL SKILLS MATRIX:',
            '• Languages: ' + skillsData.languages.map(s => s.name).join(', '),
            '• Backend: ' + skillsData.backend.map(s => s.name).join(', '),
            '• Databases: ' + skillsData.databases.map(s => s.name).join(', '),
            '• Core CS: ' + skillsData.coreCs.map(s => s.name).join(', ')
          ].join('\n')
        });
        break;

      case 'experience':
        newEntries.push({
          type: 'output',
          content: experienceData.map(e => 
            e.role + ' @ ' + e.company + ' (' + e.period + ') - ' + e.location + '\n' + e.highlights.map(h => '  • ' + h).join('\n') + '\nTech: ' + e.techStack.join(', ')
          ).join('\n\n')
        });
        break;

      case 'education':
        newEntries.push({
          type: 'output',
          content: educationData.map(ed => 
            ed.institution + '\n' + ed.degree + ' | ' + ed.score + ' (' + ed.period + ')\n' + ed.details
          ).join('\n\n')
        });
        break;

      case 'leetcode':
      case 'dsa':
        newEntries.push({
          type: 'output',
          content: [
            'DSA & ALGORITHMIC PROBLEM SOLVING:',
            '• Solved: 150+ problems on LeetCode',
            '• Core intuition: Two Pointers, Sliding Window, Monotonic Stacks, Trees, Graphs, DP, Binary Search',
            '• Profile: ' + personalInfo.social.leetcode
          ].join('\n')
        });
        break;

      case 'contact':
        newEntries.push({
          type: 'output',
          content: [
            'CONTACT COORDINATES:',
            '• Email: ' + personalInfo.email,
            '• Phone: ' + personalInfo.phone,
            '• GitHub: ' + personalInfo.social.github,
            '• LinkedIn: ' + personalInfo.social.linkedin,
            '• Location: ' + personalInfo.location
          ].join('\n')
        });
        break;

      case 'resume':
        if (onOpenResume) onOpenResume();
        newEntries.push({
          type: 'output',
          content: 'Opening resume modal and rendering document viewer...'
        });
        break;

      case 'get':
        if (subCmd === 'resume') {
          if (onOpenResume) onOpenResume();
          newEntries.push({
            type: 'output',
            content: 'Fetching resume payload... Opened in-app PDF viewer modal.'
          });
        } else {
          newEntries.push({
            type: 'error',
            content: 'Unknown resource "' + subCmd + '". Try "get resume" or "help".'
          });
        }
        break;

      case 'curl':
        if (subCmd === '/api/projects' || subCmd === 'https://api.navneet.dev/v1/projects') {
          newEntries.push({
            type: 'json',
            content: JSON.stringify({
              statusCode: 200,
              status: 'OK',
              timestamp: new Date().toISOString(),
              total: projectsData.length,
              data: projectsData.map(p => ({
                id: p.id,
                title: p.title,
                category: p.category,
                tags: p.tags,
                architecture: p.architecture
              }))
            }, null, 2)
          });
        } else if (subCmd === '/api/skills') {
          newEntries.push({
            type: 'json',
            content: JSON.stringify({
              statusCode: 200,
              status: 'OK',
              skills: skillsData
            }, null, 2)
          });
        } else if (subCmd === '/api/experience') {
          newEntries.push({
            type: 'json',
            content: JSON.stringify({
              statusCode: 200,
              status: 'OK',
              experience: experienceData
            }, null, 2)
          });
        } else if (subCmd === '/api/health' || subCmd === '/actuator/health') {
          newEntries.push({
            type: 'json',
            content: JSON.stringify({
              status: 'UP',
              components: {
                db: { status: 'UP', details: { database: 'MySQL/MongoDB', validationQuery: 'isValid()' } },
                diskSpace: { status: 'UP', details: { free: '89.4GB', threshold: '10.0GB' } },
                springAi: { status: 'UP', details: { provider: 'OpenAI/Gemini', fallbackReady: true } }
              }
            }, null, 2)
          });
        } else {
          newEntries.push({
            type: 'error',
            content: 'HTTP 404 NOT FOUND: Route "' + subCmd + '" not recognized.\nSupported routes: /api/projects, /api/skills, /api/experience, /api/health'
          });
        }
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      default:
        newEntries.push({
          type: 'error',
          content: 'Command not recognized: "' + rawCmd + '". Type "help" to see valid commands.'
        });
        break;
    }

    setHistory((prev) => [...prev, ...newEntries]);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput('');
        } else {
          setHistoryIndex(nextIndex);
          setInput(commandHistory[nextIndex]);
        }
      }
    }
  };

  const copyTerminalLogs = () => {
    const text = history.map(h => typeof h.content === 'string' ? h.content : JSON.stringify(h.content)).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id='terminal' className='py-16 bg-[#0B0F13]'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4'>
          <div>
            <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
              <TerminalIcon className='w-4 h-4' />
              <span>Interactive Backend Console</span>
            </div>
            <h2 className='text-3xl font-extrabold text-white tracking-tight'>
              NavneetOS <span className='text-gray-500 text-xl font-normal font-mono'>CLI Shell</span>
            </h2>
            <p className='text-gray-400 text-sm mt-1 max-w-xl'>
              An interactive terminal for engineers and recruiters. Query live JSON payloads or execute shell commands.
            </p>
          </div>

          <div className='flex flex-wrap items-center gap-1.5'>
            <span className='text-xs font-mono text-gray-500 mr-1 hidden sm:inline'>Quick Run:</span>
            {quickCommands.slice(0, 5).map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className='px-2.5 py-1 rounded bg-[#161D26] hover:bg-[#232C3A] text-[11px] font-mono text-gray-300 hover:text-red-400 border border-[#232C3A] hover:border-red-500/40 transition-all cursor-pointer'
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>

        <div className='rounded-xl bg-[#0E131A] border border-[#232C3A] shadow-2xl overflow-hidden font-mono text-xs sm:text-sm'>
          <div className='px-4 py-3 bg-[#12171E] border-b border-[#232C3A] flex items-center justify-between'>
            <div className='flex items-center gap-2'>
              <div className='w-3 h-3 rounded-full bg-red-500' />
              <div className='w-3 h-3 rounded-full bg-amber-500' />
              <div className='w-3 h-3 rounded-full bg-emerald-500' />
              <span className='ml-2 text-xs text-gray-400 font-medium'>navneet@workstation: ~/portfolio (zsh)</span>
            </div>

            <div className='flex items-center gap-2'>
              <button
                onClick={copyTerminalLogs}
                className='flex items-center gap-1 px-2 py-1 rounded text-xs text-gray-400 hover:text-white hover:bg-[#161D26] transition-colors cursor-pointer'
                title='Copy Terminal Logs'
              >
                {copied ? <Check className='w-3.5 h-3.5 text-emerald-400' /> : <Copy className='w-3.5 h-3.5' />}
                <span className='text-[11px] hidden sm:inline'>{copied ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                onClick={() => setHistory([])}
                className='p-1 rounded text-gray-400 hover:text-white hover:bg-[#161D26] cursor-pointer'
                title='Clear Output'
              >
                <RefreshCw className='w-3.5 h-3.5' />
              </button>
            </div>
          </div>

          <div 
            onClick={() => inputRef.current?.focus()}
            className='p-4 sm:p-6 min-h-[300px] max-h-[460px] overflow-y-auto space-y-3 font-mono cursor-text'
          >
            {history.map((entry, idx) => (
              <div key={idx} className='leading-relaxed'>
                {entry.type === 'system' && (
                  <div className='text-gray-500 flex items-start gap-2'>
                    <span className='text-red-500 font-bold'>[SYS]</span>
                    <span>{entry.content}</span>
                  </div>
                )}
                {entry.type === 'user' && (
                  <div className='text-white flex items-center gap-2 font-semibold'>
                    <span className='text-red-500'>navneet@portfolio:~$</span>
                    <span className='text-yellow-300'>{entry.content}</span>
                  </div>
                )}
                {entry.type === 'output' && (
                  <div className='text-gray-300 whitespace-pre-wrap pl-4 border-l-2 border-red-500/40 my-1 text-xs sm:text-[13px]'>
                    {entry.content}
                  </div>
                )}
                {entry.type === 'json' && (
                  <pre className='text-emerald-400 bg-[#070A0D] p-3 rounded-lg border border-[#232C3A] overflow-x-auto text-[12px] my-1 font-mono'>
                    {entry.content}
                  </pre>
                )}
                {entry.type === 'error' && (
                  <div className='text-red-400 whitespace-pre-wrap pl-4 border-l-2 border-red-500 my-1 text-xs'>
                    {entry.content}
                  </div>
                )}
              </div>
            ))}

            <div className='flex items-center gap-2 pt-2'>
              <span className='text-red-500 font-bold whitespace-nowrap'>navneet@portfolio:~$</span>
              <input
                ref={inputRef}
                type='text'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='type "help" or "curl /api/projects"...'
                className='w-full bg-transparent text-white focus:outline-none text-xs sm:text-sm font-mono placeholder:text-gray-600'
                autoComplete='off'
                spellCheck='false'
              />
            </div>
            <div ref={terminalEndRef} />
          </div>

          <div className='px-4 py-2 bg-[#12171E] border-t border-[#232C3A] flex flex-wrap items-center justify-between text-[11px] text-gray-500 font-mono'>
            <div className='flex items-center gap-3'>
              <span>Java Runtime 21</span>
              <span>•</span>
              <span>Spring Boot 3.3</span>
              <span>•</span>
              <span className='text-emerald-400'>REST API Ready</span>
            </div>
            <div className='hidden sm:inline'>Press Enter ↵ to run</div>
          </div>
        </div>
      </div>
    </section>
  );
}