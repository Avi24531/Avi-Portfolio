import type { Metadata } from 'next';
import { FadeUp } from '@/components/animations/FadeUp';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Work — Avi',
  description: 'A showcase of AI automation projects built by Avi — n8n workflows, AI voice agents, WhatsApp bots, and more.',
};

const projects = [
  {
    name: 'Lead Capture Automation',
    image: '/work/lead-capture-automation.svg',
    desc: 'End-to-end n8n pipeline that qualifies inbound leads from multiple channels, enriches contact data, and pushes them straight into the CRM with zero manual effort.',
    tags: ['n8n', 'CRM', 'Webhooks'],
    outcome: '3× faster lead response time',
  },
  {
    name: 'AI Voice Receptionist',
    image: '/work/ai-voice-receptionist.svg',
    desc: 'A Vapi-powered inbound voice agent that answers calls 24/7, handles FAQs, qualifies prospects, and books discovery calls into Calendly automatically.',
    tags: ['Voice AI', 'Twilio', 'Vapi'],
    outcome: '80% of calls handled without a human',
  },
  {
    name: 'WhatsApp Booking Bot',
    image: '/work/whatsapp-booking-bot.svg',
    desc: 'WhatsApp chatbot that lets clients browse availability, confirm bookings, receive reminders, and pay via Stripe — all inside a single conversation thread.',
    tags: ['WhatsApp', 'Calendly', 'Stripe'],
    outcome: '90% reduction in no-shows',
  },
  {
    name: 'Invoice & Follow-up System',
    image: '/work/invoice-followup-system.svg',
    desc: 'Automated invoicing pipeline that generates, sends, and chases unpaid invoices — escalating politely over time and reconciling payments in the accounting tool.',
    tags: ['Automation', 'Finance', 'n8n'],
    outcome: '40% faster average payment cycle',
  },
  {
    name: 'AI Email Triage Agent',
    image: '/work/ai-email-triage-agent.svg',
    desc: 'GPT-4-powered agent that reads the shared inbox, categorises messages, drafts replies for routine queries, and escalates complex cases to the right team member.',
    tags: ['OpenAI', 'Email', 'GPT-4'],
    outcome: '5 hrs/week saved per team member',
  },
  {
    name: 'Onboarding Automation',
    image: '/work/onboarding-automation.svg',
    desc: 'Multi-step onboarding sequence triggered on sign-up — provisions accounts, sends personalised welcome emails, creates Notion workspaces, and schedules a kick-off call.',
    tags: ['Make', 'Notion', 'Calendly'],
    outcome: 'Onboarding time cut from 2 days to 2 hrs',
  },
];

export default function WorkPage() {
  return (
    <>
      {/* HERO */}
      <section className="relative w-full bg-white pt-20 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <FadeUp delay={0}>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 block">
              Work
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              <span className="text-gray-300">Things I&apos;ve</span>{' '}
              <span className="text-gray-900">built for clients.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-gray-500 max-w-xl leading-relaxed">
              A selection of automation systems, AI agents, and workflow pipelines delivered to
              real businesses — each one saving hours every week.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* PROJECTS GRID */}
      <section className="relative w-full bg-white pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <FadeUp key={i} delay={0.07 * i}>
                <div className="group relative bg-gray-50 border border-gray-100 rounded-[24px] overflow-hidden hover:border-gray-200 hover:shadow-lg hover:shadow-gray-100/80 transition-all duration-300">
                  <div className="relative h-[220px] overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gray-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="text-white text-sm font-semibold flex items-center gap-1.5">
                        View Case Study <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <h2 className="text-xl font-bold text-gray-900 mb-2">{p.name}</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mb-5">{p.desc}</p>
                    <div className="inline-flex items-center gap-1.5 bg-green-50 border border-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                      {p.outcome}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span key={tag} className="bg-gray-200 text-gray-600 text-xs font-medium px-3 py-1 rounded-full">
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

      {/* CTA */}
      <section className="relative w-full bg-gray-950 py-28 px-6">
        <FadeUp delay={0}>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gray-500">Have a project</span>{' '}
              <span className="text-white">in mind?</span>
            </h2>
            <p className="text-gray-400 text-lg mb-10">
              Let&apos;s talk about what we can automate for your business.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-4 rounded-full transition-colors shadow-lg shadow-indigo-600/20"
            >
              Get in Touch <ArrowRight size={16} />
            </Link>
          </div>
        </FadeUp>
      </section>
    </>
  );
}
