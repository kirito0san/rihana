import { footer, site } from '../data/content';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-10">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
          <div>
            <p className="text-xl font-bold text-stone-900 mb-2">{site.name}</p>
            <p className="text-stone-600 text-sm max-w-sm leading-relaxed">{site.tagline}</p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {footer.columns[0].links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-stone-700 text-sm hover:text-stone-900 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-stone-200 mt-8 pt-6">
          <p className="text-stone-500 text-sm">
            © {new Date().getFullYear()} {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
