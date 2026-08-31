'use client';

import type { Metadata } from 'next';
import { FadeUp } from '@/components/animations/FadeUp';
import Link from 'next/link';
import { useState, FormEvent } from 'react';
import { Clock, Video, Send } from 'lucide-react';

/* NOTE: metadata export cannot coexist with 'use client' in Next.js App Router.
   Move metadata to a separate layout or a server wrapper if needed.
   For now we keep the page client-only so the form works without a server action. */

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();

    // Placeholder handler — logs to console and shows feedback to the user.
    // Replace with a real API call (e.g. Resend, Formspree, Server Action) when ready.
    console.log('[ContactForm] Submitted:', { name, email, message });

    setStatus('sending');
    // Simulate async work
    setTimeout(() => {
      setStatus('sent');
    }, 1200);
  }

  return (
    <>
      {/* HERO */}
      <section className="relative w-full bg-white pt-24 pb-12 text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center">
          <FadeUp delay={0}>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 block">
              Contact
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
              <span className="text-gray-400">Let&apos;s start a</span>{' '}
              <span className="text-gray-900">conversation.</span>
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-lg text-gray-500 max-w-xl leading-relaxed mx-auto">
              Tell me about your project, or skip the form and book a call directly — whatever
              feels more natural.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* TWO-PANEL SECTION */}
      <section className="relative w-full bg-white py-16 pb-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* ── LEFT: DARK FORM CARD (3/5 width on lg) ── */}
            <FadeUp delay={0.1} className="lg:col-span-3">
              <div className="bg-gray-900 rounded-[28px] p-8 md:p-10 h-full flex flex-col">
                <h2 className="text-xl font-bold text-white mb-7">Send me a message</h2>

                {status === 'sent' ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
                    <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center">
                      <Send size={22} className="text-green-400" />
                    </div>
                    <p className="text-white font-semibold text-lg">Message sent!</p>
                    <p className="text-gray-400 text-sm">
                      Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-2 text-indigo-400 hover:text-indigo-300 text-sm font-medium transition-colors"
                    >
                      Send another message →
                    </button>
                  </div>
                ) : (
                  <form
                    id="contact-form"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5 flex-1"
                  >
                    {/* Name */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
                      />
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5 flex-1">
                      <label htmlFor="contact-message" className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={6}
                        placeholder="Tell me about your project, the tasks you want automated, or any questions you have..."
                        className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors resize-none"
                      />
                    </div>

                    {/* Submit */}
                    <button
                      id="contact-submit"
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full bg-white hover:bg-gray-100 disabled:bg-gray-200 text-gray-900 font-semibold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2"
                    >
                      {status === 'sending' ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : (
                        <>
                          <Send size={15} />
                          Submit Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeUp>

            {/* ── RIGHT: LIGHT BOOKING PANEL (2/5 width on lg) ── */}
            <FadeUp delay={0.2} className="lg:col-span-2">
              <div className="bg-gray-50 border border-gray-100 rounded-[28px] p-8 md:p-10 h-full flex flex-col items-center text-center gap-6">
                {/* Circular photo placeholder */}
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 ring-4 ring-white shadow-md">
                  <div className="flex flex-col items-center gap-1 text-gray-400">
                    <div className="w-8 h-8 rounded-full bg-gray-300" />
                  </div>
                </div>

                <div>
                  <p className="font-bold text-gray-900 text-lg mb-1">Avi Chaulagain</p>
                  <p className="text-gray-500 text-sm">AI Automation Specialist</p>
                </div>

                <div className="w-full h-px bg-gray-200" />

                <div className="flex flex-col gap-4 flex-1 w-full">
                  <p className="text-gray-700 text-sm leading-relaxed font-medium">
                    Prefer to talk it through instead of filling in a form?
                  </p>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Book a free discovery call — no sales pitch, just an honest conversation about
                    what automation can do for your business.
                  </p>

                  {/* Duration pill */}
                  <div className="inline-flex items-center gap-2 bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold px-4 py-2 rounded-full mx-auto">
                    <Clock size={13} />
                    Approximately 15 minutes
                  </div>
                </div>

                {/* Book a Call button */}
                <Link
                  id="book-call-btn"
                  href="https://calendly.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3.5 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20"
                >
                  <Video size={15} />
                  Book a Call
                </Link>

                <p className="text-gray-400 text-xs">
                  100% free &middot; No commitment &middot; Instant confirmation
                </p>
              </div>
            </FadeUp>

          </div>
        </div>
      </section>
    </>
  );
}
