import { FadeUp } from '@/components/animations/FadeUp';
import { ScrollRevealText } from '@/components/animations/ScrollRevealText';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center pt-24 pb-16 px-6 max-w-6xl mx-auto">
      
      {/* HERO SECTION */}
      <section className="w-full relative min-h-[70vh] flex flex-col justify-end pb-12">
        <FadeUp delay={0.1}>
          {/* Status Pill */}
          <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full mb-8">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-700">2 projects left in August</span>
          </div>
        </FadeUp>

        <FadeUp delay={0.2} yOffset={40}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gray-900 leading-[1.1] mb-12 max-w-4xl">
            Automating your business with AI.
          </h1>
        </FadeUp>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full mt-auto gap-8">
          <FadeUp delay={0.3} className="max-w-md">
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              I build custom n8n workflows, intelligent voice agents, and WhatsApp booking bots to scale your operations without scaling your headcount.
            </p>
          </FadeUp>

          <FadeUp delay={0.4}>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center bg-gray-900 hover:bg-black text-white text-base font-medium px-8 py-4 rounded-full transition-all"
            >
              Email Me
            </Link>
          </FadeUp>
        </div>
        
        {/* Placeholder for Hero Portrait */}
        <FadeUp delay={0.5} className="w-full mt-16 h-[500px] bg-gray-100 rounded-[32px] overflow-hidden relative group">
          <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
            <p className="text-gray-400 font-medium">Hero Portrait Placeholder</p>
          </div>
        </FadeUp>
      </section>

      {/* GSAP TEXT REVEAL SECTION PREVIEW */}
      <section className="w-full py-32 flex flex-col items-center text-center">
        <div className="max-w-3xl">
          <ScrollRevealText 
            text="I help forward-thinking solopreneurs and businesses automate their most tedious tasks, freeing up hundreds of hours every month." 
            className="text-4xl md:text-5xl leading-tight"
          />
        </div>
      </section>

    </div>
  );
}
