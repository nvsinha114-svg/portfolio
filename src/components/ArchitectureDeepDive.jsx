import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ArchitectureDeepDive() {
  const [activeTab, setActiveTab] = useState('fullstack');

  return (
    <section id='architecture' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-12'>
          <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
            <span>// 04. System Design & Topology</span>
          </div>
          <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
            Backend Architecture Deep Dive
          </h2>
          <p className='text-gray-400 text-sm sm:text-base mt-2'>
            End-to-end data pipelines, security filter chains, and intelligent AI orchestration flows designed for enterprise reliability.
          </p>
        </div>

        <div className='flex flex-wrap items-center gap-3 mb-8'>
          <button
            onClick={() => setActiveTab('fullstack')}
            className={'px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ' + (
              activeTab === 'fullstack'
                ? 'bg-red-600 text-white shadow-sm shadow-red-500/20'
                : 'bg-[#12171E] text-gray-400 hover:text-white border border-[#232C3A]'
            )}
          >
            1. Enterprise Spring Boot Layered Flow
          </button>
          <button
            onClick={() => setActiveTab('springai')}
            className={'px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ' + (
              activeTab === 'springai'
                ? 'bg-red-600 text-white shadow-sm shadow-red-500/20'
                : 'bg-[#12171E] text-gray-400 hover:text-white border border-[#232C3A]'
            )}
          >
            2. Spring AI Intelligent Pipeline
          </button>
        </div>

        {activeTab === 'fullstack' && (
          <div className='rounded-xl bg-[#12171E] border border-[#232C3A] p-6 sm:p-8 space-y-8 shadow-2xl'>
            <div>
              <h3 className='text-lg font-bold text-white mb-1'>
                Full-Stack Enterprise Request Lifecycle
              </h3>
              <p className='text-xs font-mono text-gray-400'>
                Frontend (Vercel) ↓ REST API ↓ Spring Security (JWT) ↓ Controller ↓ Service Layer ↓ JPA/MongoDB ↓ AI Engine
              </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 font-mono text-xs'>
              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] flex flex-col justify-between'>
                <div>
                  <div className='text-[10px] text-red-500 font-bold mb-1'>01. CLIENT</div>
                  <div className='font-semibold text-white'>React + Vite</div>
                  <div className='text-[11px] text-gray-400 mt-1'>HTTP-Only Cookie / Bearer Header</div>
                </div>
                <div className='text-[10px] text-gray-500 mt-3 pt-2 border-t border-[#232C3A]'>Vercel Edge</div>
              </div>

              <div className='p-4 rounded-lg bg-[#161D26] border border-red-500/40 flex flex-col justify-between'>
                <div>
                  <div className='text-[10px] text-red-400 font-bold mb-1'>02. SECURITY</div>
                  <div className='font-semibold text-white'>SecurityFilterChain</div>
                  <div className='text-[11px] text-gray-400 mt-1'>JwtAuthenticationFilter validation</div>
                </div>
                <div className='text-[10px] text-gray-500 mt-3 pt-2 border-t border-[#232C3A]'>Spring Security</div>
              </div>

              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] flex flex-col justify-between'>
                <div>
                  <div className='text-[10px] text-red-500 font-bold mb-1'>03. CONTROLLER</div>
                  <div className='font-semibold text-white'>REST Controllers</div>
                  <div className='text-[11px] text-gray-400 mt-1'>@Valid DTO request binding</div>
                </div>
                <div className='text-[10px] text-gray-500 mt-3 pt-2 border-t border-[#232C3A]'>API Gateway</div>
              </div>

              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] flex flex-col justify-between'>
                <div>
                  <div className='text-[10px] text-red-500 font-bold mb-1'>04. SERVICE</div>
                  <div className='font-semibold text-white'>Business Logic</div>
                  <div className='text-[11px] text-gray-400 mt-1'>Transactions & validation rules</div>
                </div>
                <div className='text-[10px] text-gray-500 mt-3 pt-2 border-t border-[#232C3A]'>@Service Beans</div>
              </div>

              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] flex flex-col justify-between'>
                <div>
                  <div className='text-[10px] text-red-500 font-bold mb-1'>05. PERSISTENCE</div>
                  <div className='font-semibold text-white'>JPA / Mongo Repo</div>
                  <div className='text-[11px] text-gray-400 mt-1'>Indexed query executions</div>
                </div>
                <div className='text-[10px] text-gray-500 mt-3 pt-2 border-t border-[#232C3A]'>MySQL / MongoDB</div>
              </div>

              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] flex flex-col justify-between'>
                <div>
                  <div className='text-[10px] text-purple-400 font-bold mb-1'>06. AI ENGINE</div>
                  <div className='font-semibold text-white'>Spring AI Client</div>
                  <div className='text-[11px] text-gray-400 mt-1'>Gemini / OpenAI generation</div>
                </div>
                <div className='text-[10px] text-gray-500 mt-3 pt-2 border-t border-[#232C3A]'>External APIs</div>
              </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#232C3A] text-xs'>
              <div className='p-3.5 rounded bg-[#161D26] border border-[#232C3A]'>
                <span className='text-red-400 font-mono font-bold block mb-1'>Stateless Tokens:</span>
                <span className='text-gray-400'>Zero session state on server; microservices scale horizontally with signed JWT claims.</span>
              </div>
              <div className='p-3.5 rounded bg-[#161D26] border border-[#232C3A]'>
                <span className='text-red-400 font-mono font-bold block mb-1'>Defensive Fallbacks:</span>
                <span className='text-gray-400'>If external AI quota expires or network partitions occur, local deterministic heuristics guarantee uptime.</span>
              </div>
              <div className='p-3.5 rounded bg-[#161D26] border border-[#232C3A]'>
                <span className='text-red-400 font-mono font-bold block mb-1'>Clean Layering:</span>
                <span className='text-gray-400'>Strict separation between DTOs, entity models, and service interfaces for high testability.</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'springai' && (
          <div className='rounded-xl bg-[#12171E] border border-[#232C3A] p-6 sm:p-8 space-y-8 shadow-2xl'>
            <div>
              <h3 className='text-lg font-bold text-white mb-1'>
                Spring AI Backend Orchestration Flow
              </h3>
              <p className='text-xs font-mono text-gray-400'>
                User Request ↓ REST Controller ↓ AI Service ↓ Spring AI Prompt Engine ↓ LLM Provider ↓ Structured DTO Parser ↓ Client
              </p>
            </div>

            <div className='p-5 rounded-lg bg-[#0E131A] border border-[#232C3A] font-mono text-xs overflow-x-auto space-y-4'>
              <div className='flex items-center justify-between text-gray-300 min-w-[700px]'>
                <div className='p-3 rounded bg-[#161D26] border border-[#232C3A] text-center w-36'>
                  <div className='text-red-500 font-bold'>Input Payload</div>
                  <div className='text-[11px] text-gray-400'>Image / Deed / Query</div>
                </div>

                <ArrowRight className='w-4 h-4 text-red-500 shrink-0' />

                <div className='p-3 rounded bg-[#161D26] border border-red-500/40 text-center w-40'>
                  <div className='text-red-400 font-bold'>AiService.java</div>
                  <div className='text-[11px] text-gray-400'>Deterministic Math & Heuristics</div>
                </div>

                <ArrowRight className='w-4 h-4 text-red-500 shrink-0' />

                <div className='p-3 rounded bg-[#161D26] border border-[#232C3A] text-center w-44'>
                  <div className='text-purple-400 font-bold'>Spring AI Prompt</div>
                  <div className='text-[11px] text-gray-400'>System & User Templates</div>
                </div>

                <ArrowRight className='w-4 h-4 text-red-500 shrink-0' />

                <div className='p-3 rounded bg-[#161D26] border border-[#232C3A] text-center w-36'>
                  <div className='text-yellow-400 font-bold'>Gemini / OpenAI</div>
                  <div className='text-[11px] text-gray-400'>LLM Inference</div>
                </div>

                <ArrowRight className='w-4 h-4 text-red-500 shrink-0' />

                <div className='p-3 rounded bg-[#161D26] border border-emerald-500/40 text-center w-40'>
                  <div className='text-emerald-400 font-bold'>Structured DTO</div>
                  <div className='text-[11px] text-gray-400'>Validated JSON Response</div>
                </div>
              </div>
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-400'>
              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] space-y-1'>
                <span className='text-white font-bold font-mono block'>Zero Math Hallucinations:</span>
                <p>Investment calculations (Cap Rates, Rental Yields, Price/SqFt) are calculated deterministically in Java before passing to AI for contextual explanation.</p>
              </div>
              <div className='p-4 rounded-lg bg-[#161D26] border border-[#232C3A] space-y-1'>
                <span className='text-white font-bold font-mono block'>Enforced Schema Integrity:</span>
                <p>Output parsers deserialize LLM responses into strongly-typed Java records and DTOs, rejecting corrupted payloads before returning to the frontend.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}