import { Mail, Phone, MapPin } from 'lucide-react';
import { contact } from '../data/content';
import Reveal from './Reveal';

export default function CTA() {
  const hasContact = contact.email || contact.phone || contact.address;

  return (
    <section id="contact" className="section bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight mb-5">
              {contact.title}
            </h2>
            <p className="text-stone-300 text-base lg:text-lg leading-relaxed max-w-xl">
              {contact.text}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.06}>
            {hasContact ? (
              <ul className="space-y-5">
                {contact.email && (
                  <li className="flex items-start gap-4">
                    <Mail size={20} className="text-stone-300 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-stone-400 mb-1">البريد الإلكتروني</p>
                      <a href={`mailto:${contact.email}`} className="text-white underline underline-offset-4 decoration-stone-500 hover:decoration-white">
                        {contact.email}
                      </a>
                    </div>
                  </li>
                )}
                {contact.phone && (
                  <li className="flex items-start gap-4">
                    <Phone size={20} className="text-stone-300 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-stone-400 mb-1">الهاتف</p>
                      <a href={`tel:${contact.phone.replace(/\s+/g, '')}`} className="text-white underline underline-offset-4 decoration-stone-500 hover:decoration-white" dir="ltr">
                        {contact.phone}
                      </a>
                    </div>
                  </li>
                )}
                {contact.address && (
                  <li className="flex items-start gap-4">
                    <MapPin size={20} className="text-stone-300 mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm text-stone-400 mb-1">الموقع</p>
                      <p className="text-white">{contact.address}</p>
                    </div>
                  </li>
                )}
              </ul>
            ) : (
              <div className="rounded-xl border border-stone-700 p-6 bg-stone-800/50">
                <p className="text-stone-200 leading-relaxed">
                  {contact.note}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
