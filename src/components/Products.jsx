import { products } from '../data/content';
import Reveal from './Reveal';

export default function Products() {
  return (
    <section id="products" className="section bg-white">
      <div className="max-w-7xl mx-auto">
        <Reveal className="section-header">
          <h2 className="text-3xl lg:text-5xl font-bold text-stone-900 tracking-tight mb-4">المنتجات</h2>
          <p className="text-stone-700 text-base lg:text-lg leading-relaxed max-w-2xl mx-auto">
            أربع منتجات أساسية للعناية اليومية. المكونات مكتوبة بوضوح.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <Reveal as="article" key={product.id} className="flex flex-col" delay={index * 0.05}>
              <div className="aspect-[4/5] rounded-xl bg-stone-100 border border-stone-200 overflow-hidden mb-4">
                <img
                  src={product.image}
                  alt={product.imageAlt}
                  width={960}
                  height={1200}
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <p className="text-sm text-stone-600 mb-2">{product.category}</p>
              <h3 className="font-bold text-stone-900 text-xl leading-snug mb-3">{product.name}</h3>
              <p className="text-stone-700 text-sm leading-relaxed mb-5 flex-1">
                {product.description}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-lg px-4 py-3 border border-[#3F5A45] text-[#3F5A45] text-sm font-medium hover:bg-[#3F5A45] hover:text-white transition-colors"
              >
                اسأل عن هذا المنتج
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
