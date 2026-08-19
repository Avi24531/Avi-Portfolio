'use client';

import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '@/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export function ScrollRevealText({ text, className }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Get all span elements within the container
    const words = container.querySelectorAll('span');

    // Create the GSAP timeline with ScrollTrigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: container,
        start: 'top 80%', // when the top of the container hits 80% of the viewport height
        end: 'bottom 40%', // when the bottom of the container hits 40%
        scrub: true, // tie the animation to the scrollbar
      }
    });

    // Animate words from dim gray to full contrast
    tl.to(words, {
      color: 'inherit',
      stagger: 0.1,
      ease: 'none',
    });

    return () => {
      // Cleanup ScrollTrigger instances on unmount
      if (tl.scrollTrigger) {
        tl.scrollTrigger.kill();
      }
      tl.kill();
    };
  }, []);

  // Split text into words and wrap them in spans
  const words = text.split(' ');

  return (
    <h2 
      ref={containerRef} 
      className={cn('text-gray-400 font-bold', className)}
    >
      {words.map((word, index) => (
        <React.Fragment key={index}>
          <span className="transition-colors duration-150" style={{ color: 'inherit', opacity: 1, willChange: 'color' }}>
            {word}
          </span>
          {index < words.length - 1 && ' '}
        </React.Fragment>
      ))}
    </h2>
  );
}
