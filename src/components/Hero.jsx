import { ArrowLeft } from 'lucide-react';
import { hero } from '../data/content';
import Reveal from './Reveal';

const heroImage = '/images/hero.jpg';

export default function Hero() {
  return (
    <section className="pt-28 lg:pt-36 pb-16 lg:pb-24 px-6 lg:px-12 bg-stone-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-900 leading-[1.15] mb-6 text-balance">
              {hero.headline}
            </h1>
            <p className="text-base sm:text-lg text-stone-700 mb-8 max-w-xl leading-relaxed">
              {hero.subhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#products" className="btn-primary">
                {hero.primary}
                <ArrowLeft size={18} aria-hidden="true" />
              </a>
              <a href="#about" className="btn-outline">
                {hero.secondary}
              </a>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.08}>
            <div className="aspect-[4/5] rounded-xl bg-stone-200 border border-stone-300 overflow-hidden">
              <img
                src={heroImage}
                alt={hero.imageAlt}
                width={1200}
                height={1500}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
