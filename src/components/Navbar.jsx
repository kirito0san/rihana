import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks, site } from '../data/content';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <a
            href="#"
            className="font-bold text-stone-900 text-2xl tracking-tight"
            aria-label="الصفحة الرئيسية لريحانه"
          >
            {site.name}
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium" aria-label="التنقل الرئيسي">
            {navLinks.map((link) => (
              <a
                key={link.href + link.label}
                href={link.href}
                className={link.isCta ? 'btn-primary py-2.5 px-5 text-sm' : 'text-stone-700 hover:text-stone-900 transition-colors'}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            className="lg:hidden rounded-lg text-stone-800 p-2 border border-stone-300 hover:bg-stone-50 transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            type="button"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`lg:hidden border-t border-stone-200 bg-white ${mobileMenuOpen ? 'block' : 'hidden'}`}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 space-y-1" aria-label="قائمة الجوال">
          {navLinks.map((link) => (
            <a
              key={link.href + link.label}
              href={link.href}
              className={`block rounded-lg px-3 py-3 text-base transition-colors ${
                link.isCta
                  ? 'bg-[#3F5A45] text-white text-center font-medium mt-2'
                  : 'text-stone-800 hover:bg-stone-50'
              }`}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
