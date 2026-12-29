'use client';

import { useEffect, useRef, useState } from 'react';

const LINES = [
  'Know what stays in your pocket.',
  'Plan each month before it slips past.',
];

const LINE_WORD_ITEMS = (() => {
  let cursor = 0;
  return LINES.map((line, lineIdx) =>
    line.split(' ').map((word, wordIdx) => {
      const index = cursor;
      cursor += 1;
      return { word, index, key: `${lineIdx}-${wordIdx}` };
    })
  );
})();

const TOTAL_WORDS = LINE_WORD_ITEMS.reduce((sum, line) => sum + line.length, 0);

export default function TaglineReveal() {
  const sectionRef = useRef(null);
  const [activeCount, setActiveCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      const id = window.requestAnimationFrame(() => {
        setReducedMotion(true);
        setActiveCount(TOTAL_WORDS);
      });
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = null;

    const updateProgress = () => {
      rafId = null;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.34;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setActiveCount(Math.round(clamped * TOTAL_WORDS));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    rafId = window.requestAnimationFrame(updateProgress);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Core promise"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-[680px] mx-auto text-center">
          <h2 className="heading-2 leading-[1.15]">
            {LINE_WORD_ITEMS.map((words, lineIdx) => (
              <span key={lineIdx} className="block">
                {words.map(({ word, index, key }) => {
                  const isActive = reducedMotion || index < activeCount;

                  return (
                    <span
                      key={key}
                      className="inline-block mr-[0.26em] last:mr-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        color: '#0a0a0a',
                        opacity: isActive ? 1 : 0.28,
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
