'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FaqSection({ items = [] }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="caption-3 uppercase tracking-widest text-orange-600">
            Questions and answers
          </span>
          <h2 id="faq-heading" className="heading-3 text-neutral-950 mt-2">
            Frequently asked questions
          </h2>
          <p className="body-3 text-neutral-600 mt-3 max-w-[680px] mx-auto">
            Plain answers about guest mode, privacy, currencies, and getting started.
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-neutral-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-neutral-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-inset transition-colors duration-300 cursor-pointer"
                >
                  <span className="title-3 text-neutral-950">{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`text-neutral-500 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'rotate-180 text-orange-600' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div id={panelId} className="px-6 pb-4">
                    <p className="body-6 text-neutral-600 leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
