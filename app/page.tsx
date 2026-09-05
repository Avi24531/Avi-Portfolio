'use client';

import { FadeUp } from '@/components/animations/FadeUp';
import { ScrollRevealText } from '@/components/animations/ScrollRevealText';
import { EmailButton } from '@/components/ui/EmailButton';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Plus, X, Bot, Workflow, MessageSquare, Mic, ArrowRight, CheckCircle } from 'lucide-react';

/* ─── DATA ──────────────────────────────────────────────────────────── */

const projects = [
  { name: 'Lead Capture Automation', image: '/work/lead-capture-automation.svg', tags: ['n8n', 'CRM'] },
  { name: 'AI Voice Receptionist', image: '/work/ai-voice-receptionist.svg', tags: ['Voice AI', 'Twilio'] },
  { name: 'WhatsApp Booking Bot', image: '/work/whatsapp-booking-bot.svg', tags: ['WhatsApp', 'Calendly'] },
  { name: 'Invoice & Follow-up System', image: '/work/invoice-followup-system.svg', tags: ['Automation', 'Finance'] },
];

const services = [
  {
    icon: Workflow,
    title: 'n8n Workflow Automation',
    description:
      'I design and build powerful automation pipelines using n8n — syncing your CRM, auto-generating reports, and routing leads without anyone lifting a finger.',
    tools: ['n8n', 'Make', 'Zapier'],
    tags: ['Integrations', 'Webhooks', 'APIs', '+more'],
    highlight: false,
  },
  {
    icon: Mic,
    title: 'AI Voice Agents',
    description:
      'Deploy 24/7 AI-powered voice receptionists that handle inbound calls, answer FAQs, qualify leads, and book appointments — no human required.',
    tools: ['Vapi', 'ElevenLabs', 'OpenAI'],
    tags: ['Voice AI', 'Inbound Calls', 'Lead Qual', '+more'],
    highlight: true,
  },
  {
    icon: MessageSquare,
    title: 'WhatsApp & Booking Bots',
    description:
      'Intelligent WhatsApp chatbots that handle client enquiries, confirm bookings, send reminders, and collect payments — all inside the app they already use.',
    tools: ['WhatsApp API', 'Calendly', 'Stripe'],
    tags: ['WhatsApp', 'Booking', 'Payments', '+more'],
    highlight: false,
  },
];

const steps = [
  {
    title: 'Discovery Call',
    desc: "We start with a free 30-minute call to understand your business, bottlenecks, and the tasks eating up your team's time.",
  },
  {
    title: 'Scope & Roadmap',
    desc: 'I map out a clear automation blueprint — tools, flows, integrations, and a timeline so you know exactly what you\'re getting.',
  },
  {
    title: 'Build & Integrate',
    desc: 'I build your workflows, bots, or agents — testing each trigger, edge case, and failure point before you ever see it.',
  },
  {
    title: 'Delivery & Handoff',
    desc: 'You get a live walkthrough, full documentation, and short training videos so your team can manage things confidently.',
  },
  {
    title: 'Post-Delivery Support',
    desc: '14 days of free support after delivery to catch any issues and fine-tune performance as real data comes in.',
  },
];

const tools = [
  { name: 'n8n', desc: 'Open-source workflow automation', highlight: true },
  { name: 'OpenAI', desc: 'GPT-4 & Whisper for intelligence', highlight: false },
  { name: 'Vapi.ai', desc: 'AI voice agent infrastructure', highlight: false },
  { name: 'WhatsApp API', desc: 'Business messaging at scale', highlight: false },
  { name: 'ElevenLabs', desc: 'Realistic AI voice synthesis', highlight: false },
  { name: 'Make (Integromat)', desc: 'Visual automation builder', highlight: false },
];

const faqs = [
  {
    q: 'How long does it take to build an automation?',
    a: 'Most projects take 3–10 business days depending on complexity. A simple n8n workflow might be done in 2 days; a full AI voice agent system with integrations typically takes 7–10 days.',
  },
  { q: 'Do I need any technical knowledge to use the systems you build?', a: '' },
  { q: 'What platforms and tools do you work with?', a: '' },
  { q: 'What if something breaks after the project is delivered?', a: '' },
  { q: 'Can you automate something specific to my industry?', a: '' },
  { q: 'How much does it cost to work with you?', a: '' },
];

/* ─── PAGE ──────────────────────────────────────────────────────────── */

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative w-full bg-white">
        <div className="max-w-6xl mx-auto px-6 pt-12 pb-24">
          {/* Large centred portrait */}
          <FadeUp delay={0.05}>
            <div className="w-full h-[480px] bg-gray-100 rounded-[28px] overflow-hidden flex items-center justify-center mb-12">
              <div className="flex flex-col items-center gap-3 text-gray-400">
                <div className="w-24 h-24 rounded-full bg-gray-200" />
                <span className="text-sm font-medium">Portrait Photo</span>
              </div>
            </div>
          </FadeUp>

          {/* Bottom row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            {/* Left – pill + headline */}
            <div>
              <FadeUp delay={0.15}>
                <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <span className="text-sm font-medium text-gray-700">2 projects left in August</span>
                </div>
              </FadeUp>
              <FadeUp delay={0.25}>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-gray-900 leading-[1.1]">
                  I automate businesses with AI.
                </h1>
              </FadeUp>
            </div>

            {/* Right – bio + button */}
            <div className="flex flex-col gap-5">
              <FadeUp delay={0.35}>
                <p className="text-lg text-gray-500 leading-relaxed">
                  I&apos;m Avi — a freelance AI automation specialist. I build n8n workflows, AI voice agents,
                  and WhatsApp bots that handle the repetitive work so you can focus on what matters.
                </p>
              </FadeUp>
              <FadeUp delay={0.45}>
                <EmailButton className="px-7 py-3.5 w-fit" />
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCROLL-REVEAL TEXT ────────────────────────────────────────── */}
      <section className="relative w-full bg-white py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollRevealText
            text="I help forward-thinking solopreneurs and businesses automate their most tedious tasks, freeing up hundreds of hours every month."
            className="text-4xl md:text-5xl leading-tight"
          />
        </div>
      </section>

      {/* ── FEATURED WORKS ────────────────────────────────────────────── */}
      <section className="relative w-full bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp delay={0}>
            <div className="flex items-center justify-between mb-10">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">
                Featured works
              </span>
              <Link
                href="/work"
                className="text-sm font-medium text-gray-900 hover:text-indigo-600 inline-flex items-center gap-1 transition-colors"
              >
                All Works <ArrowRight size={14} />
              </Link>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <FadeUp key={i} delay={0.08 * i}>
                {/* Fixed height card — height is always reserved in layout */}
                <div className="group relative h-[280px] bg-gray-100 rounded-[24px] overflow-hidden cursor-pointer">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white font-semibold text-base mb-2 drop-shadow">{p.name}</p>
                    <div className="flex gap-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-3 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST BENTO ───────────────────────────────────────────────── */}
      <section id="testimonials" className="relative w-full bg-white py-12">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeUp delay={0}>
              <div className="h-full bg-gray-50 rounded-[24px] p-8 border border-gray-100 flex flex-col gap-4">
                <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-xs font-bold px-3 py-1 rounded-full w-fit">
                  <Bot size={12} /> Top Rated Freelancer
                </div>
                <h3 className="text-lg font-bold text-gray-900">Recognized for automation excellence</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Delivering high-impact AI automation solutions to clients across 5+ countries.
                </p>
                <div className="mt-auto h-16 bg-gray-200 rounded-xl" />
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <div className="h-full bg-gray-900 rounded-[24px] p-8 flex flex-col gap-4">
                <span className="text-6xl text-indigo-400 font-serif leading-none">&ldquo;</span>
                <p className="text-white text-sm leading-relaxed flex-1">
                  Avi exceeded my expectations from start to finish. He communicated clearly,
                  understood my requirements, and delivered high-quality work on time. The solution
                  was well-structured, reliable, and exactly what I needed. I&apos;d definitely work
                  with him again.
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-indigo-700 rounded-full flex-shrink-0 flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold tracking-wide">AK</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">Adhi Kesavan</p>
                    <p className="text-gray-400 text-xs">[role/title]</p>
                  </div>
                </div>
              </div>
            </FadeUp>

            <FadeUp delay={0.2}>
              <div className="h-full bg-gray-50 rounded-[24px] p-8 border border-gray-100 flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full mb-4">
                    <CheckCircle size={16} /> 100% Job Success
                  </div>
                  <p className="text-gray-500 text-sm">Across 30+ delivered automation projects</p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────── */}
      {/*
        Extra bottom padding (pb-32 md:pb-40) compensates for the middle card's
        -translate-y-8 so it never visually overlaps the next section.
        The translate is applied to the INNER card div, not the FadeUp wrapper,
        so FadeUp still reserves its full layout height.
      */}
      <section className="relative w-full bg-white pt-24 pb-32 md:pb-40">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp delay={0}>
            <div className="mb-16">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 block">
                Services
              </span>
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
                <FadeUp key={i} delay={0.1 * i}>
                  {/*
                    Elevation is on the inner div — NOT on FadeUp — so the
                    wrapper still occupies its natural grid cell height.
                  */}
                  <div
                    className={`relative rounded-[24px] p-8 flex flex-col gap-5 min-h-[360px] ${
                      s.highlight
                        ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/30 md:-translate-y-8'
                        : 'bg-gray-50 text-gray-900 border border-gray-100'
                    }`}
                  >
                    {/* Peek shadow — contained below the card, z-below */}
                    {s.highlight && (
                      <div className="absolute inset-x-4 -bottom-3 h-full bg-black/60 rounded-[24px] -z-10" />
                    )}

                    <div className="flex items-start justify-between">
                      <h3 className={`text-xl font-bold ${s.highlight ? 'text-white' : 'text-gray-900'}`}>
                        {s.title}
                      </h3>
                      <Icon size={22} className={s.highlight ? 'text-white/60' : 'text-gray-400'} />
                    </div>

                    <p className={`text-sm leading-relaxed flex-1 ${s.highlight ? 'text-indigo-100' : 'text-gray-500'}`}>
                      {s.description}
                    </p>

                    {/* Tool thumbnails */}
                    <div className="flex gap-2">
                      {s.tools.map((t) => (
                        <div
                          key={t}
                          className={`flex-1 h-10 rounded-xl flex items-center justify-center ${
                            s.highlight ? 'bg-white/20' : 'bg-gray-200'
                          }`}
                        >
                          <span className={`text-[10px] font-bold ${s.highlight ? 'text-white' : 'text-gray-500'}`}>
                            {t}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Tag pills */}
                    <div className="flex flex-wrap gap-2">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`text-xs font-medium px-3 py-1.5 rounded-full ${
                            s.highlight ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS — dark full-width, zig-zag ───────────────────── */}
      <section id="how-it-works" className="relative w-full bg-gray-950 py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp delay={0}>
            <div className="text-center mb-20">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3 block">
                How it works
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                From idea to running automation.
              </h2>
            </div>
          </FadeUp>

          <div className="flex flex-col gap-10">
            {steps.map((step, i) => (
              <FadeUp key={i} delay={0.1 * i}>
                {/* Zig-zag: even rows left-align, odd rows right-align */}
                <div className={`w-full md:w-[60%] ${i % 2 !== 0 ? 'md:ml-auto' : 'md:mr-auto'}`}>
                  <div className="relative bg-gray-900 border border-gray-800 rounded-[24px] p-8">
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

      {/* ── TOOLS GRID ────────────────────────────────────────────────── */}
      <section className="relative w-full bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp delay={0}>
            <div className="mb-10">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 block">
                Tools I use
              </span>
              <h2 className="text-4xl font-bold text-gray-900">Built with the best-in-class stack.</h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tools.map((tool, i) => (
              <FadeUp key={i} delay={0.07 * i}>
                <div
                  className={`flex items-center gap-4 p-5 rounded-[20px] ${
                    tool.highlight
                      ? 'bg-indigo-600 shadow-lg shadow-indigo-600/20'
                      : 'bg-gray-50 border border-gray-100'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${
                      tool.highlight ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {tool.name[0]}
                  </div>
                  <div>
                    <p className={`font-semibold text-sm ${tool.highlight ? 'text-white' : 'text-gray-900'}`}>
                      {tool.name}
                    </p>
                    <p className={`text-xs mt-0.5 ${tool.highlight ? 'text-indigo-200' : 'text-gray-500'}`}>
                      {tool.desc}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────── */}
      <section id="faq" className="relative w-full bg-white py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left */}
            <FadeUp delay={0}>
              <div>
                <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 block">
                  FAQs
                </span>
                <h2 className="text-4xl font-bold text-gray-900 mb-8">
                  <span className="text-gray-300">Got a question?</span>{' '}
                  I probably have an answer.
                </h2>
                <EmailButton className="px-6 py-3 gap-2" />
              </div>
            </FadeUp>

            {/* Right */}
            <FadeUp delay={0.1}>
              <div>
                <div className="inline-block bg-indigo-50 text-indigo-700 text-xs font-bold px-4 py-2 rounded-full mb-6 border border-indigo-100">
                  🤝 I&apos;m here to help you
                </div>

                <div className="divide-y divide-gray-100">
                  {faqs.map((faq, i) => (
                    <div key={i} className="py-4">
                      <button
                        onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                        className="w-full flex items-center justify-between text-left"
                      >
                        <span className="text-sm font-medium text-gray-800 pr-4">{faq.q}</span>
                        <span
                          className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border transition-colors ${
                            openFaq === i
                              ? 'bg-gray-900 border-gray-900 text-white'
                              : 'border-gray-300 text-gray-500'
                          }`}
                        >
                          {openFaq === i ? <X size={12} /> : <Plus size={12} />}
                        </span>
                      </button>

                      {/* CSS grid trick: grid-rows 0fr → 1fr gives smooth height animation without JS */}
                      <div
                        className="overflow-hidden transition-all duration-300 ease-out"
                        style={{
                          display: 'grid',
                          gridTemplateRows: openFaq === i && faq.a ? '1fr' : '0fr',
                        }}
                      >
                        <div className="min-h-0">
                          <p className="text-sm text-gray-500 leading-relaxed pt-3 pb-1">{faq.a}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── CLOSING CTA — dark full-width ─────────────────────────────── */}
      <section className="relative w-full bg-gray-950 py-32 px-6">
        <FadeUp delay={0}>
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-10 shadow-lg shadow-indigo-600/30">
              <Bot size={26} className="text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              <span className="text-gray-500">Ready to stop doing</span>{' '}
              <span className="text-white">manual, repetitive work?</span>
            </h2>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg shadow-indigo-600/20"
            >
              Book a Free Call <ArrowRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </section>
    </>
  );
}
