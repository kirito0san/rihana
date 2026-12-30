import { Helmet } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import About from './components/About';
import WhyUs from './components/WhyUs';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import { site } from './data/content';

export default function App() {
  return (
    <>
      <Helmet>
        <html lang="ar" dir="rtl" />
        <title>ريحانه | منتجات عناية نباتية للبشرة والجسم</title>
        <meta
          name="description"
          content="ريحانه تصنع منتجات عناية نباتية للبشرة والجسم بمكونات واضحة. صابون، زيوت، وكريمات للاستخدام اليومي."
        />
        <link rel="canonical" href={site.url} />
        <meta property="og:title" content="ريحانه | منتجات عناية نباتية للبشرة والجسم" />
        <meta property="og:description" content="منتجات عناية نباتية للبشرة والجسم بمكونات واضحة." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={site.url} />
        <meta name="twitter:card" content="summary_large_image" />
      </Helmet>

      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white text-stone-900">
          <Navbar />
          <main>
            <Hero />
            <Products />
            <About />
            <WhyUs />
            <HowItWorks />
            <FAQ />
            <CTA />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </>
  );
}
