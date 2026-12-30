import { about } from '../data/content';
import Reveal from './Reveal';

const aboutImage = '/images/about.jpg';

export default function About() {
  return (
    <section id="about" className="section bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <Reveal className="lg:col-span-5">
            <div className="aspect-[4/5] rounded-xl bg-stone-200 border border-stone-300 overflow-hidden">
              <img
                src={aboutImage}
                alt="قوالب صابون طبيعية مصنوعة يدويًا مع أوراق نباتية خضراء"
                width={1200}
                height={1500}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <h2 className="text-3xl lg:text-5xl font-bold text-stone-900 tracking-tight mb-6">
              {about.title}
            </h2>
            <div className="space-y-5 max-w-2xl">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="text-base lg:text-lg text-stone-700 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 border-t border-stone-200 pt-8">
              <p className="text-stone-800 font-medium mb-3">ما نلتزم به</p>
              <ul className="space-y-2 text-stone-700">
                <li>مكونات نباتية مكتوبة بوضوح.</li>
                <li>بدون عطور صناعية وبدون ألوان صناعية.</li>
                <li>تحضير على دفعات صغيرة.</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
