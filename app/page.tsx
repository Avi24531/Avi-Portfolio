'use client';

import { FadeUp } from '@/components/animations/FadeUp';
import { ScrollRevealText } from '@/components/animations/ScrollRevealText';
import Link from 'next/link';
import { useState } from 'react';
import { Plus, X, Bot, Workflow, MessageSquare, Mic, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const projects = [
  { name: 'Lead Capture Automation', tags: ['n8n', 'CRM'] },
  { name: 'AI Voice Receptionist', tags: ['Voice AI', 'Twilio'] },
  { name: 'WhatsApp Booking Bot', tags: ['WhatsApp', 'Calendly'] },
  { name: 'Invoice & Follow-up System', tags: ['Automation', 'Finance'] },
];

const services = [
  {
    icon: Workflow,
    title: 'n8n Workflow Automation',
    description:
      'I design and build powerful no-code automation pipelines using n8n — from syncing your CRM to auto-generating reports and routing leads without lifting a finger.',
    tools: ['n8n', 'Make', 'Zapier'],
    tags: ['Integrations', 'Webhooks', 'APIs', '+more'],
  },
  {
    icon: Mic,
    title: 'AI Voice Agents',
    description:
      'Deploy 24/7 AI-powered voice receptionists that handle inbound calls, answer FAQs, qualify leads, and book appointments — all without a human on the other end.',
    tools: ['Vapi', 'ElevenLabs', 'OpenAI'],
    tags: ['Voice AI', 'Inbound Calls', 'Lead Qual', '+more'],
    highlight: true,
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp & Booking Bots',
    description:
      'Intelligent WhatsApp chatbots that handle client enquiries, confirm bookings, send reminders, and collect payments — all within the app your customers already use.',
    tools: ['WhatsApp API', 'Calendly', 'Stripe'],
    tags: ['WhatsApp', 'Booking', 'Payments', '+more'],
  },
];

const steps = [
  { title: 'Discovery Call', desc: 'We start with a free 30-minute call to understand your business, bottlenecks, and the tasks eating up your team\'s time.' },
  { title: 'Scope & Roadmap', desc: 'I map out a clear automation blueprint — tools, flows, integrations, and a timeline so you know exactly what you\'re getting.' },
  { title: 'Build & Integrate', desc: 'I build your workflows, bots, or agents — testing each trigger, edge case, and failure point before you ever see it.' },
  { title: 'Delivery & Handoff', desc: 'You get a live walkthrough, full documentation, and short training videos so your team can manage things confidently.' },
  { title: 'Post-Delivery Support', desc: '14 days of free support after delivery to catch any issues and fine-tune performance as real data comes in.' },
];

const tools = [
  { name: 'n8n', desc: 'Open-source workflow automation', highlight: true },
  { name: 'OpenAI', desc: 'GPT-4 & Whisper for intelligence' },
  { name: 'Vapi.ai', desc: 'AI voice agent infrastructure' },
  { name: 'WhatsApp API', desc: 'Business messaging at scale' },
  { name: 'ElevenLabs', desc: 'Realistic AI voice synthesis' },
  { name: 'Make (Integromat)', desc: 'Visual automation builder' },
];

const faqs = [
  { q: 'How long does it take to build an automation?', a: 'Most projects take 3–10 business days depending on complexity. A simple n8n workflow might be done in 2 days; a full AI voice agent system with integrations typically takes 7–10 days.' },
  { q: 'Do I need any technical knowledge to use the systems you build?' },
  { q: 'What platforms and tools do you work with?' },
  { q: 'What if something breaks after the project is delivered?' },
  { q: 'Can you automate something specific to my industry?' },
  { q: 'How much does it cost to work with you?' },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="flex flex-col w-full bg-white">

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto px-6 pt-12 pb-24">
        {/* Large centered portrait */}
        <FadeUp delay={0.1} className="w-full h-[480px] bg-gray-100 rounded-[28px] overflow-hidden relative mb-12">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-gray-400">
              <div className="w-24 h-24 rounded-full bg-gray-200" />
              <span className="text-sm font-medium">Portrait Photo</span>
            </div>
          </div>
        </FadeUp>

        {/* Bottom row: pill + headline (left) | bio + button (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          {/* Left: pill + headline */}
          <div>
            <FadeUp delay={0.2}>
              <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                <span className="text-sm font-medium text-gray-700">2 projects left in August</span>
              </div>
            </FadeUp>
            <FadeUp delay={0.3} yOffset={20}>
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1]">
                I automate businesses with AI.
              </h1>
            </FadeUp>
          </div>

          {/* Right: bio + email button */}
          <div className="flex flex-col gap-5">
            <FadeUp delay={0.4} yOffset={20}>
              <p className="text-lg text-gray-500 leading-relaxed">
                I'm Avi — a freelance AI automation specialist. I build n8n workflows, AI voice agents, and WhatsApp bots that handle the work so you don't have to.
              </p>
            </FadeUp>
            <FadeUp delay={0.5} yOffset={20}>
              <Link
                href="mailto:avi@example.com"
                className="inline-flex items-center justify-center bg-gray-900 hover:bg-black text-white text-sm font-medium px-7 py-3.5 rounded-full transition-all w-fit"
              >
                Email Me
              </Link>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ─── FEATURED WORKS ───────────────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto px-6 py-20">
        <FadeUp delay={0}>
          <div className="flex items-center justify-between mb-10">
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">Featured works</span>
            <Link href="/work" className="text-sm font-medium text-gray-900 hover:text-indigo-600 inline-flex items-center gap-1 transition-colors">
              All Works <ArrowRight size={14} />
            </Link>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <FadeUp key={i} delay={0.1 * i}>
              <div className="group relative h-[280px] bg-gray-100 rounded-[24px] overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-400 text-sm font-medium">
                  Project Screenshot
                </div>
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-semibold text-base mb-2">{p.name}</p>
                  <div className="flex gap-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ─── TRUST BENTO ──────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto px-6 py-12">
        <FadeUp delay={0}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Panel 1: Recognition */}
            <div className="bg-gray-50 rounded-[24px] p-8 border border-gray-100">
              <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full mb-5">
                <Bot size={12} /> Top Rated Freelancer
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Recognized for automation excellence</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Delivering high-impact AI automation solutions to clients across 5+ countries.</p>
              <div className="mt-5 h-16 bg-gray-200 rounded-xl" />
            </div>

            {/* Panel 2: Testimonial — dark */}
            <div className="bg-gray-900 rounded-[24px] p-8">
              <span className="text-6xl text-indigo-500 font-serif leading-none block mb-4">"</span>
              <p className="text-white text-sm leading-relaxed mb-6">
                Avi built us an AI booking bot in under a week. It now handles 90% of our inbound enquiries automatically. Genuinely impressive work.
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-700 rounded-full" />
                <div>
                  <p className="text-white text-sm font-semibold">Sarah K.</p>
                  <p className="text-gray-400 text-xs">Founder, MediBook Clinic</p>
                </div>
              </div>
            </div>

            {/* Panel 3: Stat pill */}
            <div className="bg-gray-50 rounded-[24px] p-8 border border-gray-100 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full mb-4">
                  <CheckCircle size={16} /> 100% Job Success
                </div>
                <p className="text-gray-500 text-sm">Across 30+ delivered automation projects</p>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ─── SERVICES ─────────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto px-6 py-24">
        <FadeUp delay={0}>
          <div className="mb-12">
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 block">Services</span>
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="text-gray-300">The tools I use to</span>{' '}
              <span className="text-gray-900">save you time.</span>
            </h2>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeUp key={i} delay={0.1 * i} className={s.highlight ? 'md:-translate-y-6' : ''}>
                <div className={`relative rounded-[24px] p-8 min-h-[360px] flex flex-col gap-5 ${
                  s.highlight
                    ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30'
                    : 'bg-gray-50 text-gray-900 border border-gray-100'
                }`}>
                  {/* Peek shadow card for highlighted */}
                  {s.highlight && (
                    <div className="absolute inset-x-4 bottom-[-12px] h-full bg-black/60 rounded-[24px] -z-10" />
                  )}

                  <div className="flex items-start justify-between">
                    <h3 className={`text-xl font-bold ${s.highlight ? 'text-white' : 'text-gray-900'}`}>{s.title}</h3>
                    <Icon size={22} className={s.highlight ? 'text-white/70' : 'text-gray-400'} />
                  </div>

                  <p className={`text-sm leading-relaxed flex-1 ${s.highlight ? 'text-indigo-100' : 'text-gray-500'}`}>{s.description}</p>

                  {/* Thumbnail row */}
                  <div className="flex gap-2">
                    {s.tools.map(t => (
                      <div key={t} className={`flex-1 h-10 rounded-xl ${s.highlight ? 'bg-white/20' : 'bg-gray-200'} flex items-center justify-center`}>
                        <span className={`text-[10px] font-bold ${s.highlight ? 'text-white' : 'text-gray-500'}`}>{t}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {s.tags.map(tag => (
                      <span key={tag} className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                        s.highlight ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                      }`}>{tag}</span>
                    ))}
                  </div>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </section>

      {/* ─── HOW IT WORKS — Dark section, zig-zag ────────────────────── */}
      <section className="w-full bg-gray-950 py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp delay={0}>
            <div className="text-center mb-20">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 block">How it works</span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">From idea to running automation.</h2>
            </div>
          </FadeUp>

          <div className="flex flex-col gap-8">
            {steps.map((step, i) => (
              <FadeUp key={i} delay={0.1 * i}>
                <div className={`w-full md:w-[60%] ${i % 2 !== 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                  <div className="bg-gray-900 border border-gray-800 rounded-[24px] p-8 relative">
                    <span className="absolute -top-5 -left-5 w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center font-bold text-white text-lg shadow-lg">
                      {i + 1}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-3 mt-1">{step.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TOOLS GRID ───────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto px-6 py-24">
        <FadeUp delay={0}>
          <div className="mb-10">
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 block">Tools I use</span>
            <h2 className="text-4xl font-bold text-gray-900">Built with the best-in-class stack.</h2>
          </div>
        </FadeUp>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tools.map((tool, i) => (
            <FadeUp key={i} delay={0.08 * i}>
              <div className={`flex items-center gap-4 p-5 rounded-[20px] ${
                tool.highlight
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-gray-50 border border-gray-100'
              }`}>
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                  tool.highlight ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
                }`}>
                  {tool.name[0]}
                </div>
                <div>
                  <p className={`font-semibold text-sm ${tool.highlight ? 'text-white' : 'text-gray-900'}`}>{tool.name}</p>
                  <p className={`text-xs mt-0.5 ${tool.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>{tool.desc}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────────────── */}
      <section className="w-full max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <FadeUp delay={0}>
            <div>
              <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 block">FAQs</span>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                <span className="text-gray-300">Got a question?</span>{' '}
                I probably have an answer.
              </h2>
              <Link
                href="mailto:avi@example.com"
                className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white text-sm font-medium px-6 py-3 rounded-full transition-all"
              >
                Email Me
              </Link>
            </div>
          </FadeUp>

          {/* Right */}
          <FadeUp delay={0.1}>
            <div>
              <div className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-4 py-2 rounded-full mb-6 border border-indigo-200">
                🤝 I&apos;m here to help you
              </div>

              <div className="divide-y divide-gray-100">
                {faqs.map((faq, i) => (
                  <div key={i} className="py-4">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                      className="w-full flex items-center justify-between text-left group"
                    >
                      <span className={`text-sm font-medium pr-4 ${openFaq === i ? 'text-gray-900' : 'text-gray-700'}`}>{faq.q}</span>
                      <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                        openFaq === i ? 'bg-gray-900 border-gray-900 text-white' : 'border-gray-300 text-gray-500'
                      }`}>
                        {openFaq === i ? <X size={12} /> : <Plus size={12} />}
                      </span>
                    </button>
                    {openFaq === i && faq.a && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-sm text-gray-500 leading-relaxed pt-3">{faq.a}</p>
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ─── CLOSING CTA — Dark full-width ───────────────────────────── */}
      <section className="w-full bg-gray-950 py-32 px-6">
        <FadeUp delay={0}>
          <div className="max-w-2xl mx-auto text-center">
            {/* Decorative icon */}
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-10 shadow-lg shadow-indigo-600/30">
              <Bot size={26} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="text-gray-500">Ready to stop doing</span>{' '}
              <span className="text-white">manual, repetitive work?</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-full transition-all shadow-lg shadow-indigo-600/20"
            >
              Book a Free Call <ArrowRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </section>

    </div>
  );
}
