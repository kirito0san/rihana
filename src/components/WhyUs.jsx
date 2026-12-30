import { why } from '../data/content';
import Reveal from './Reveal';

export default function WhyUs() {
  return (
    <section className="section bg-white">
      <div className="max-w-7xl mx-auto">
        <Reveal className="section-header">
          <h2 className="text-3xl lg:text-5xl font-bold text-stone-900 tracking-tight mb-4">{why.title}</h2>
          <p className="text-stone-700 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            تفاصيل بسيطة تهم المستخدم قبل الشراء.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {why.items.map((item, index) => (
            <Reveal key={item.title} className="border-t border-stone-300 pt-5" delay={index * 0.05}>
              <h3 className="font-bold text-stone-900 text-lg mb-3">{item.title}</h3>
              <p className="text-stone-700 text-sm leading-relaxed">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
