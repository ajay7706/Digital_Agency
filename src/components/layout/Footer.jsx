import { Link } from 'react-router-dom';
import { Mail, Phone, Globe2, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { serviceCategories } from '../../data/servicesData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="container-site py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Agency Intro */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand text-white font-display font-bold text-sm">
                VN
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-lg font-bold text-white">
                  {siteConfig.brandName}
                </span>
                <span className="text-xs text-slate-300">
                  {siteConfig.brandTagline}
                </span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-brand hover:bg-white/5 hover:text-white"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="text-slate-300 hover:text-white">Home</Link></li>
              <li><Link to="/industries" className="text-slate-300 hover:text-white">Industries</Link></li>
              <li><Link to="/work" className="text-slate-300 hover:text-white">Our Work</Link></li>
              <li><Link to="/process" className="text-slate-300 hover:text-white">See How We Work</Link></li>
              <li><Link to="/about" className="text-slate-300 hover:text-white">About Us</Link></li>
              <li><Link to="/insights" className="text-slate-300 hover:text-white">Insights</Link></li>
              <li><Link to="/contact" className="text-slate-300 hover:text-white">Contact</Link></li>
              <li><Link to="/book-a-call" className="text-blue-300 font-medium hover:text-white">Book a Call</Link></li>
            </ul>
          </div>

          {/* Exact 5 Service Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {serviceCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Global Reach */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
              Global Desk
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>India · USA · UK · Canada · Australia · UAE</span>
              </li>
            </ul>
            <p className="text-xs text-slate-400 pt-1">{siteConfig.contact.hours}</p>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            &copy; {currentYear} {siteConfig.brandName} [Placeholder Legal Entity]. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap items-center gap-6 text-xs">
            {siteConfig.legalLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-slate-300 transition-colors hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
