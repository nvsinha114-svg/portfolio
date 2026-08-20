import React, { useState } from 'react';
import { Cpu, Play, RefreshCw, CheckCircle2, TrendingUp, FileSearch } from 'lucide-react';

export default function AiEngineering() {
  const [selectedDemo, setSelectedDemo] = useState('investment');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simOutput, setSimOutput] = useState(null);

  const capabilities = [
    {
      id: 'investment',
      title: 'AI Investment Analysis',
      icon: TrendingUp,
      desc: 'Deterministic math in Java (Rental Yield, Cap Rate, ROI) combined with Gemini AI market synthesis.',
      sampleRequest: {
        propertyPrice: 450000,
        expectedMonthlyRent: 2800,
        squareFeet: 1650,
        propertyType: 'Residential Apartment',
        cityTier: 'Tier-1 Urban Metro'
      },
      sampleResponse: {
        deterministicMetrics: {
          grossRentalYield: '7.46%',
          estimatedAnnualRent: '$33,600',
          pricePerSqFt: '$272.72'
        },
        aiMarketInsight: {
          investmentGrade: 'A- (High Growth & Strong Cash Flow)',
          cashFlowOutlook: 'Favorable yield above 6.5% regional median benchmark.',
          riskFactors: ['Short-term interest fluctuations', 'Maintenance reserve allocation recommended at 8% of gross rent'],
          advisorDisclaimer: 'AI-assisted estimation. Final verification requires certified financial appraisal.'
        }
      }
    },
    {
      id: 'document',
      title: 'Deed & Contract Verification',
      icon: FileSearch,
      desc: 'Deed, lease agreement, and document token analysis checking essential clauses and missing terms.',
      sampleRequest: {
        documentType: 'Commercial Lease Agreement',
        clauseCount: 14,
        jurisdiction: 'State Regulatory Framework'
      },
      sampleResponse: {
        aiAnalysis: {
          status: 'PROCESSED_WITH_FLAGS',
          verifiedClauses: ['Payment Schedule', 'Occupancy Term', 'Sublease Limitations'],
          flagsIdentified: ['Missing specific termination grace period clause (30-day requirement)'],
          verificationRequirement: 'Final legal verification must be performed by human registrar/counsel.'
        }
      }
    },
    {
      id: 'receipt',
      title: 'OCR Receipt Parsing Engine',
      icon: Cpu,
      desc: 'Unstructured OCR token stream structured into audit-ready financial expense items via Spring AI.',
      sampleRequest: {
        rawOcrText: 'WHOLE FOODS #1024 04/12/2026 MILK $4.29 APPLES $6.50 ORGANIC EGGS $5.99 SUB $16.78 TAX $1.34 TOTAL $18.12 CARD ****4412',
      },
      sampleResponse: {
        structuredExpenseDto: {
          vendor: 'Whole Foods Market',
          date: '2026-04-12',
          currency: 'USD',
          lineItems: [
            { item: 'Milk', price: 4.29, category: 'Groceries' },
            { item: 'Apples', price: 6.50, category: 'Produce' },
            { item: 'Organic Eggs', price: 5.99, category: 'Dairy' }
          ],
          tax: 1.34,
          totalAmount: 18.12,
          paymentMethod: 'Credit Card (ending 4412)',
          auditConfidence: '0.98'
        }
      }
    }
  ];

  const handleSimulate = (demoId) => {
    setIsSimulating(true);
    setSimOutput(null);
    setTimeout(() => {
      const active = capabilities.find(c => c.id === demoId);
      setSimOutput(active.sampleResponse);
      setIsSimulating(false);
    }, 600);
  };

  const currentCapability = capabilities.find(c => c.id === selectedDemo);

  return (
    <section id='ai-engineering' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-14'>
          <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
            <Cpu className='w-4 h-4' />
            <span>// 05. AI-Integrated Engineering</span>
          </div>
          <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
            Backend-Integrated AI Architecture
          </h2>
          <p className='text-gray-400 text-sm sm:text-base mt-2'>
            AI is not just a UI chatbot wrapper—it is embedded deep into Spring Boot backend microservices with prompt engineering, structured DTO response validation, and resilient fallback heuristics.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mb-12'>
          {capabilities.map((cap) => {
            const Icon = cap.icon;
            const isSelected = selectedDemo === cap.id;
            return (
              <div
                key={cap.id}
                onClick={() => {
                  setSelectedDemo(cap.id);
                  setSimOutput(null);
                }}
                className={'p-6 rounded-xl border cursor-pointer transition-all duration-200 ' + (
                  isSelected
                    ? 'bg-[#161D26] border-red-500 shadow-lg shadow-red-500/10'
                    : 'bg-[#12171E] border-[#232C3A] hover:border-red-500/40 hover:bg-[#161D26]'
                )}
              >
                <div className='flex items-center justify-between mb-4'>
                  <div className={'w-10 h-10 rounded-lg flex items-center justify-center ' + (
                    isSelected ? 'bg-red-600 text-white' : 'bg-[#161D26] text-red-400 border border-[#232C3A]'
                  )}>
                    <Icon className='w-5 h-5' />
                  </div>
                  {isSelected && (
                    <span className='px-2 py-0.5 rounded text-[10px] font-mono bg-red-500/10 text-red-400 border border-red-500/30'>
                      ACTIVE INSPECTOR
                    </span>
                  )}
                </div>

                <h3 className='text-base font-bold text-white mb-2'>
                  {cap.title}
                </h3>
                <p className='text-xs text-gray-400 leading-relaxed'>
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className='rounded-xl bg-[#12171E] border border-[#232C3A] p-6 sm:p-8 shadow-2xl'>
          <div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#232C3A]'>
            <div>
              <span className='text-xs font-mono text-red-400 font-semibold uppercase'>Spring AI Pipeline Inspector</span>
              <h3 className='text-xl font-bold text-white mt-0.5'>
                {currentCapability.title}
              </h3>
            </div>

            <button
              onClick={() => handleSimulate(selectedDemo)}
              disabled={isSimulating}
              className='inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-mono font-semibold shadow-md shadow-red-600/20 disabled:opacity-50 transition-all self-start sm:self-auto cursor-pointer'
            >
              {isSimulating ? (
                <>
                  <RefreshCw className='w-3.5 h-3.5 animate-spin' />
                  <span>Processing through Spring AI...</span>
                </>
              ) : (
                <>
                  <Play className='w-3.5 h-3.5' />
                  <span>Simulate Backend AI Pipeline</span>
                </>
              )}
            </button>
          </div>

          <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 pt-6 font-mono text-xs'>
            <div className='space-y-2'>
              <div className='flex items-center justify-between text-gray-400'>
                <span className='text-[11px] uppercase tracking-wider text-gray-500'>1. Client Request Payload (@RequestBody DTO)</span>
                <span className='text-[10px] text-gray-500'>JSON</span>
              </div>
              <pre className='p-4 rounded-lg bg-[#0E131A] border border-[#232C3A] text-gray-300 overflow-x-auto min-h-[220px]'>
                {JSON.stringify(currentCapability.sampleRequest, null, 2)}
              </pre>
            </div>

            <div className='space-y-2'>
              <div className='flex items-center justify-between text-gray-400'>
                <span className='text-[11px] uppercase tracking-wider text-emerald-400'>2. Spring AI Validated DTO Response</span>
                <span className='text-[10px] text-emerald-500'>200 OK</span>
              </div>
              <pre className='p-4 rounded-lg bg-[#070A0D] border border-emerald-500/30 text-emerald-400 overflow-x-auto min-h-[220px]'>
                {isSimulating 
                  ? '/* [Spring AI Engine] Serializing prompt tokens -> Invoking LLM -> Validating schema */...' 
                  : JSON.stringify(simOutput || currentCapability.sampleResponse, null, 2)}
              </pre>
            </div>
          </div>

          <div className='mt-6 pt-4 border-t border-[#232C3A] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-400'>
            <span className='flex items-center gap-1.5 text-gray-300'>
              <CheckCircle2 className='w-4 h-4 text-red-500' />
              Fallback Heuristics: Preserves 100% application uptime if external LLM provider experiences quota limits.
            </span>
            <span className='font-mono text-gray-500 text-[11px]'>Model: GPT-3.5 / Gemini Pro API</span>
          </div>
        </div>
      </div>
    </section>
  );
}