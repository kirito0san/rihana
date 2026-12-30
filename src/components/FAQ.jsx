import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqs } from '../data/content';
import Reveal from './Reveal';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section bg-white">
      <div className="max-w-3xl mx-auto">
        <Reveal className="section-header mb-10 lg:mb-14">
          <h2 className="text-3xl lg:text-5xl font-bold text-stone-900 tracking-tight mb-4">أسئلة شائعة</h2>
          <p className="text-stone-700 text-base lg:text-lg leading-relaxed">
            إجابات مباشرة على أكثر الأسئلة تكرارًا.
          </p>
        </Reveal>

        <Reveal className="rounded-xl divide-y divide-stone-200 border border-stone-200 bg-white overflow-hidden">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex items-center justify-between gap-4 w-full text-right px-5 py-5 text-stone-900 font-medium text-base lg:text-lg hover:text-stone-700 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stone-800"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-btn-${i}`}
                  type="button"
                >
                  <span className="flex-1">{faq.q}</span>
                  <ChevronDown
                    size={20}
                    className={`text-stone-600 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={isOpen ? 'block' : 'hidden'}
                >
                  <p className="px-5 pb-5 text-stone-700 leading-relaxed text-sm lg:text-base max-w-2xl">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
