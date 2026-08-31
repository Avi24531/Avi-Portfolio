import type { Metadata } from 'next';
import { FadeUp } from '@/components/animations/FadeUp';
import Link from 'next/link';
import { ArrowRight, Workflow, Mic, MessageSquare, Zap, Globe, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — Avi',
  description: 'Learn about Avi — a freelance AI automation specialist who builds n8n workflows, AI voice agents, and WhatsApp bots.',
};

const facts = [
  { icon: Workflow, label: 'Automation Expert', value: 'n8n, Make, Zapier' },
  { icon: Mic, label: 'AI Voice Agents', value: 'Vapi, ElevenLabs' },
  { icon: MessageSquare, label: 'Conversational AI', value: 'WhatsApp, GPT-4' },
  { icon: Zap, label: 'Projects Delivered', value: '30+' },
  { icon: Globe, label: 'Clients Across', value: '5+ Countries' },
  { icon: Clock, label: 'Avg. Delivery Time', value: '3–10 business days' },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative w-full bg-white pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp delay={0}>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 block">
              About
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              <span className="text-gray-300">The person</span>{' '}
              <span className="text-gray-900">behind the automations.</span>
            </h1>
          </FadeUp>
        </div>
      </section>

      {/* BIO + PHOTO */}
      <section className="relative w-full bg-white pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Photo */}
            <FadeUp delay={0}>
              <div className="w-full aspect-[4/5] bg-gray-100 rounded-[28px] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 text-gray-400">
                  <div className="w-24 h-24 rounded-full bg-gray-200" />
                  <span className="text-sm font-medium">Portrait Photo</span>
                </div>
              </div>
            </FadeUp>

            {/* Bio */}
            <FadeUp delay={0.15}>
              <div className="flex flex-col gap-6 pt-4">
                <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full w-fit">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <span className="text-sm font-medium text-gray-700">Available for new projects</span>
                </div>

                <h2 className="text-3xl font-bold text-gray-900">Hi, I&apos;m Avi.</h2>

                <p className="text-gray-500 leading-relaxed">
                  I&apos;m a freelance AI automation specialist focused on one thing: helping solopreneurs
                  and small businesses reclaim time by automating the repetitive, manual tasks that eat
                  up their day.
                </p>
                <p className="text-gray-500 leading-relaxed">
                  I got into automation after spending years watching talented people burn hours on
                  work that software should be handling. Today I build systems using n8n, Vapi, and
                  WhatsApp APIs that run in the background — 24/7 — so your team can focus on the
                  stuff that actually moves the needle.
                </p>
                <p className="text-gray-500 leading-relaxed">
                  I&apos;ve shipped 30+ automation projects for clients across 5 countries — from solo
                  coaches to multi-location clinics. Every system comes with full documentation and
                  14 days of post-delivery support.
                </p>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white text-sm font-medium px-7 py-3.5 rounded-full transition-colors w-fit mt-2"
                >
                  Work with me <ArrowRight size={14} />
                </Link>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* FACTS GRID */}
      <section className="relative w-full bg-gray-950 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp delay={0}>
            <div className="text-center mb-14">
              <span className="text-sm font-bold text-gray-500 uppercase tracking-wider block mb-3">
                By the numbers
              </span>
              <h2 className="text-4xl font-bold">
                <span className="text-gray-500">What I</span>{' '}
                <span className="text-white">bring to the table.</span>
              </h2>
            </div>
          </FadeUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {facts.map((f, i) => {
              const Icon = f.icon;
              return (
                <FadeUp key={i} delay={0.08 * i}>
                  <div className="bg-gray-900 border border-gray-800 rounded-[20px] p-7 flex items-start gap-5">
                    <div className="w-10 h-10 bg-indigo-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon size={18} className="text-indigo-400" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">{f.label}</p>
                      <p className="text-white font-bold text-lg">{f.value}</p>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative w-full bg-white py-28 px-6">
        <FadeUp delay={0}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-300">Ready to work</span>{' '}
              <span className="text-gray-900">together?</span>
            </h2>
            <p className="text-gray-500 text-lg mb-10">
              Book a free 30-minute discovery call and let&apos;s talk about what we can automate.
            </p>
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
