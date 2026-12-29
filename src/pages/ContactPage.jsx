import { Mail, Phone, Globe2, Clock, MessageCircle, Calendar } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EnquiryForm } from '../components/sections/EnquiryForm';
import { Button } from '../components/ui/Button';

export function ContactPage() {
  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Contact Us
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Share your project requirements or connect directly.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Serving businesses across India, USA, UK, Canada, Australia, UAE, and worldwide. Select your country, currency, and required service pillars below.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="mb-5 font-display text-2xl font-bold text-navy">
              Global Enquiry Form
            </h2>
            <EnquiryForm />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-navy">
                  Direct Channels
                </h2>
                <p className="mt-1 text-sm text-body-slate">
                  Replace placeholder contact credentials before launch.
                </p>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      Business Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-navy hover:text-brand break-all"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      International Phone
                    </p>
                    <p className="font-medium text-navy">{siteConfig.contact.phone}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                    <Globe2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      Regions Served
                    </p>
                    <p className="font-medium text-navy">
                      {siteConfig.regionsServed.join(' · ')}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                      Collaboration Hours
                    </p>
                    <p className="font-medium text-navy">{siteConfig.contact.hours}</p>
                  </div>
                </li>
              </ul>

              <div className="space-y-3 border-t border-line pt-5">
                <Button
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  variant="navy"
                  className="w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Message on WhatsApp (Placeholder)
                </Button>
                <Button to="/book-a-call" variant="primary" className="w-full">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Go to Book a Call Page
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
