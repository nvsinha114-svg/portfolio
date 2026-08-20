import React, { useState } from 'react';
import { Mail, Phone, Send, Copy, Check, CheckCircle2, AlertCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, LeetCodeIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [status, setStatus] = useState({ type: '', msg: '' });

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', msg: 'Please complete all required fields.' });
      return;
    }

    const subject = encodeURIComponent('Portfolio Inquiry from ' + formData.name);
    const body = encodeURIComponent('Name: ' + formData.name + '\nEmail: ' + formData.email + '\n\nMessage:\n' + formData.message);
    window.location.href = 'mailto:' + personalInfo.email + '?subject=' + subject + '&body=' + body;

    setStatus({ 
      type: 'success', 
      msg: 'Message prepared! Opening your default mail client to dispatch...' 
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id='contact' className='py-20 bg-[#0B0F13] border-t border-[#232C3A]/60'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='max-w-3xl mb-14'>
          <div className='inline-flex items-center gap-2 text-xs font-mono text-red-500 font-semibold uppercase tracking-wider mb-2'>
            <Mail className='w-4 h-4' />
            <span>// 10. Connect & Collaborate</span>
          </div>
          <h2 className='text-3xl sm:text-4xl font-extrabold text-white tracking-tight'>
            Let's Build Something
          </h2>
          <p className='text-gray-400 text-sm sm:text-base mt-2'>
            I am actively interviewing for SDE & Backend Developer roles. Feel free to reach out directly via email, phone, or LinkedIn.
          </p>
        </div>

        <div className='grid grid-cols-1 lg:grid-cols-12 gap-10'>
          <div className='lg:col-span-5 space-y-4'>
            <div className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 transition-all flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <div className='w-10 h-10 rounded-lg bg-[#161D26] border border-red-500/20 flex items-center justify-center text-red-500'>
                  <Mail className='w-5 h-5' />
                </div>
                <div>
                  <div className='text-[11px] font-mono text-gray-500 uppercase'>Direct Email</div>
                  <a href={personalInfo.social.email} className='text-sm font-semibold text-white hover:text-red-400 transition-colors'>
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(personalInfo.email, 'email')}
                className='p-2 rounded-lg bg-[#161D26] hover:bg-[#232C3A] text-gray-400 hover:text-white transition-colors cursor-pointer'
                title='Copy Email'
              >
                {copiedEmail ? <Check className='w-4 h-4 text-emerald-400' /> : <Copy className='w-4 h-4' />}
              </button>
            </div>

            <div className='p-5 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 transition-all flex items-center justify-between'>
              <div className='flex items-center gap-3'>
                <div className='w-10 h-10 rounded-lg bg-[#161D26] border border-red-500/20 flex items-center justify-center text-red-500'>
                  <Phone className='w-5 h-5' />
                </div>
                <div>
                  <div className='text-[11px] font-mono text-gray-500 uppercase'>Phone & WhatsApp</div>
                  <a href={personalInfo.social.phone} className='text-sm font-semibold text-white hover:text-red-400 transition-colors'>
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                className='p-2 rounded-lg bg-[#161D26] hover:bg-[#232C3A] text-gray-400 hover:text-white transition-colors cursor-pointer'
                title='Copy Phone'
              >
                {copiedPhone ? <Check className='w-4 h-4 text-emerald-400' /> : <Copy className='w-4 h-4' />}
              </button>
            </div>

            <div className='grid grid-cols-3 gap-3 pt-2'>
              <a
                href={personalInfo.social.github}
                target='_blank'
                rel='noreferrer'
                className='p-4 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 hover:bg-[#161D26] text-center transition-all group'
              >
                <GithubIcon className='w-5 h-5 mx-auto mb-1.5 text-gray-300 group-hover:text-white' />
                <span className='text-xs font-mono text-gray-300'>GitHub</span>
              </a>
              <a
                href={personalInfo.social.linkedin}
                target='_blank'
                rel='noreferrer'
                className='p-4 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 hover:bg-[#161D26] text-center transition-all group'
              >
                <LinkedinIcon className='w-5 h-5 mx-auto mb-1.5 text-sky-400 group-hover:text-sky-300' />
                <span className='text-xs font-mono text-gray-300'>LinkedIn</span>
              </a>
              <a
                href={personalInfo.social.leetcode}
                target='_blank'
                rel='noreferrer'
                className='p-4 rounded-xl bg-[#12171E] border border-[#232C3A] hover:border-red-500/40 hover:bg-[#161D26] text-center transition-all group'
              >
                <LeetCodeIcon className='w-5 h-5 mx-auto mb-1.5 text-amber-400 group-hover:text-amber-300' />
                <span className='text-xs font-mono text-gray-300'>LeetCode</span>
              </a>
            </div>

            <div className='p-4 rounded-xl bg-[#0E131A] border border-[#232C3A] text-xs font-mono text-gray-400 space-y-1'>
              <div className='text-red-500 font-bold'>Current Location:</div>
              <div>Ghaziabad / Dhanbad, India</div>
              <div className='text-emerald-400 text-[11px] pt-1'>• Open to On-site Relocation & Remote Roles</div>
            </div>
          </div>

          <div className='lg:col-span-7'>
            <form onSubmit={handleSubmit} className='p-6 sm:p-8 rounded-xl bg-[#12171E] border border-[#232C3A] shadow-2xl space-y-5'>
              <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                <div className='space-y-1.5'>
                  <label className='text-xs font-mono text-gray-300'>Your Name *</label>
                  <input
                    type='text'
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder='Jane Doe'
                    className='w-full px-3.5 py-2.5 bg-[#161D26] border border-[#232C3A] rounded-lg text-sm text-white focus:outline-none focus:border-red-500/60'
                  />
                </div>
                <div className='space-y-1.5'>
                  <label className='text-xs font-mono text-gray-300'>Your Email *</label>
                  <input
                    type='email'
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder='jane@company.com'
                    className='w-full px-3.5 py-2.5 bg-[#161D26] border border-[#232C3A] rounded-lg text-sm text-white focus:outline-none focus:border-red-500/60'
                  />
                </div>
              </div>

              <div className='space-y-1.5'>
                <label className='text-xs font-mono text-gray-300'>Message / Role Opportunity *</label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder='Hi Navneet, we would like to interview you for a backend engineering role...'
                  className='w-full px-3.5 py-2.5 bg-[#161D26] border border-[#232C3A] rounded-lg text-sm text-white focus:outline-none focus:border-red-500/60'
                />
              </div>

              {status.msg && (
                <div className={'p-3 rounded-lg text-xs font-mono flex items-center gap-2 ' + (
                  status.type === 'success' 
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' 
                    : 'bg-red-500/10 text-red-400 border border-red-500/30'
                )}>
                  {status.type === 'success' ? <CheckCircle2 className='w-4 h-4 shrink-0' /> : <AlertCircle className='w-4 h-4 shrink-0' />}
                  <span>{status.msg}</span>
                </div>
              )}

              <button
                type='submit'
                className='w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-lg shadow-red-600/25 flex items-center justify-center gap-2 transition-all cursor-pointer'
              >
                <Send className='w-4 h-4' />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}