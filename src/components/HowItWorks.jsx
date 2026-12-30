import { process as processData } from '../data/content';
import Reveal from './Reveal';

export default function HowItWorks() {
  return (
    <section id="process" className="section bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <Reveal className="section-header">
          <h2 className="text-3xl lg:text-5xl font-bold text-stone-900 tracking-tight mb-4">{processData.title}</h2>
          <p className="text-stone-700 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            خطوات واضحة من اختيار المكون حتى التسليم.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {processData.steps.map((step, index) => (
            <Reveal
              key={step.step}
              className="rounded-xl border border-stone-200 bg-white p-6"
              delay={index * 0.05}
            >
              <span className="block text-sm font-bold text-stone-500 mb-4">{step.step}</span>
              <h3 className="font-bold text-stone-900 text-xl mb-3">{step.title}</h3>
              <p className="text-stone-700 text-sm leading-relaxed">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
