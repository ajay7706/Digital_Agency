import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { serviceCategories } from '../../data/servicesData';
import { industries } from '../../data/industriesData';
import { Button } from '../ui/Button';
import { ServiceIcon } from '../ui/ServiceIcon';

export function Header() {
  const [openMenu, setOpenMenu] = useState(null); // null | 'services' | 'industries'
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null); // null | 'services' | 'industries'
  const [mobileCatSlug, setMobileCatSlug] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
    setMobileCatSlug(null);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutside(e) {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors px-1 py-2 whitespace-nowrap ${
      isActive ? 'text-brand' : 'text-body-slate hover:text-navy'
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setOpenMenu(null)}
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-line bg-white/95 backdrop-blur-md shadow-[0_4px_20px_-14px_rgba(20,36,58,0.14)]'
          : 'border-line bg-white'
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between gap-4">
        {/* Agency Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center gap-3 group"
          aria-label={`${siteConfig.brandName} — Home`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-white font-display font-bold text-sm tracking-tight transition-colors group-hover:bg-brand">
            VN
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold text-navy tracking-tight">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] font-medium text-muted">
              {siteConfig.logoSubtitle}
            </span>
          </span>
        </Link>

        {/* Desktop Navigation — Exact 6 links + Book a Call CTA */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {siteConfig.navigation.map((item) => {
            if (item.dropdownType === 'services') {
              const isActive = location.pathname.startsWith('/services');
              const isOpen = openMenu === 'services';
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu('services')}
                >
                  <div className="flex items-center gap-0.5">
                    <NavLink
                      to={item.to}
                      className={`text-sm font-medium transition-colors px-1 py-2 whitespace-nowrap ${
                        isActive || isOpen
                          ? 'text-brand'
                          : 'text-body-slate hover:text-navy'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label="Toggle services mega menu"
                      onClick={() => setOpenMenu(isOpen ? null : 'services')}
                      className={`p-1 rounded-md transition-colors ${
                        isActive || isOpen
                          ? 'text-brand'
                          : 'text-muted hover:text-navy'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            }

            if (item.dropdownType === 'industries') {
              const isActive = location.pathname.startsWith('/industries');
              const isOpen = openMenu === 'industries';
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu('industries')}
                >
                  <div className="flex items-center gap-0.5">
                    <NavLink
                      to={item.to}
                      className={`text-sm font-medium transition-colors px-1 py-2 whitespace-nowrap ${
                        isActive || isOpen
                          ? 'text-brand'
                          : 'text-body-slate hover:text-navy'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label="Toggle industries dropdown"
                      onClick={() => setOpenMenu(isOpen ? null : 'industries')}
                      className={`p-1 rounded-md transition-colors ${
                        isActive || isOpen
                          ? 'text-brand'
                          : 'text-muted hover:text-navy'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute left-1/2 top-full w-[38rem] -translate-x-1/2 pt-3"
                    >
                      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_22px_50px_-20px_rgba(20,36,58,0.22)]">
                        <div className="mb-3 flex items-center justify-between border-b border-line pb-2.5">
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                            Industries We Serve
                          </span>
                          <Link
                            to="/industries"
                            role="menuitem"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-hover"
                          >
                            Explore All Industries
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {industries.map((ind) => (
                            <Link
                              key={ind.slug}
                              to={`/industries/${ind.slug}`}
                              role="menuitem"
                              className="group flex items-center gap-2.5 rounded-xl p-2.5 transition-colors hover:bg-brand-soft/60"
                            >
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-brand transition-colors group-hover:border-brand/30 group-hover:bg-white">
                                <ServiceIcon name={ind.icon} className="h-4 w-4" />
                              </span>
                              <span className="font-display text-xs font-semibold text-navy group-hover:text-brand">
                                {ind.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.to === '/'}
                className={navLinkClass}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Prominent CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Button to="/book-a-call" size="sm">
              Book a Call
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-navy transition-colors hover:bg-surface lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega Menu (Exact 5 Categories A–E) */}
      {openMenu === 'services' && (
        <div
          role="menu"
          className="absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_24px_60px_-24px_rgba(20,36,58,0.2)] lg:block"
        >
          <div className="container-site py-7">
            <div className="mb-5 flex items-center justify-between border-b border-line pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                  Services &amp; Dedicated Teams
                </p>
                <p className="text-xs text-body-slate">
                  Five integrated capabilities built for global digital growth.
                </p>
              </div>
              <Link
                to="/services"
                role="menuitem"
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-soft px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                Explore All Services
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-5 gap-6">
              {serviceCategories.map((cat) => (
                <div key={cat.slug} className="flex flex-col">
                  <Link
                    to={`/services/${cat.slug}`}
                    role="menuitem"
                    className="group flex items-start gap-2.5 pb-3 border-b border-line"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <ServiceIcon name={cat.icon} className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-sm font-bold leading-snug text-navy group-hover:text-brand">
                        {cat.title}
                      </span>
                    </div>
                  </Link>
                  <p className="mt-2.5 text-[11px] leading-relaxed text-muted">
                    {cat.shortDescription}
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {cat.services.map((srv) => (
                      <li key={srv.slug}>
                        <Link
                          to={`/services/${cat.slug}/${srv.slug}`}
                          role="menuitem"
                          className="block rounded-md px-1.5 py-1 text-xs font-medium text-body-slate transition-colors hover:bg-surface hover:text-brand"
                        >
                          {srv.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav
            aria-label="Mobile"
            className="container-site max-h-[calc(100vh-5rem)] overflow-y-auto py-5 space-y-2"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-base font-medium ${
                  isActive ? 'bg-brand-soft text-brand' : 'text-navy hover:bg-surface'
                }`
              }
            >
              Home
            </NavLink>

            {/* Expandable Services */}
            <div className="rounded-xl border border-line bg-surface/60">
              <div className="flex items-center justify-between px-4 py-3">
                <NavLink to="/services" className="text-base font-medium text-navy">
                  Services
                </NavLink>
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'services'}
                  aria-label="Expand service categories"
                  onClick={() =>
                    setMobileAccordion(mobileAccordion === 'services' ? null : 'services')
                  }
                  className="rounded-lg p-1.5 text-body-slate hover:bg-white hover:text-navy"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'services' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileAccordion === 'services' && (
                <div className="space-y-1.5 border-t border-line p-2">
                  {serviceCategories.map((cat) => {
                    const isCatOpen = mobileCatSlug === cat.slug;
                    return (
                      <div key={cat.slug} className="rounded-lg bg-white border border-line/80">
                        <div className="flex items-center justify-between px-3 py-2.5">
                          <Link
                            to={`/services/${cat.slug}`}
                            className="flex items-center gap-2.5 text-sm font-semibold text-navy"
                          >
                            <ServiceIcon name={cat.icon} className="h-4 w-4 text-brand" />
                            <span>{cat.title}</span>
                          </Link>
                          <button
                            type="button"
                            aria-expanded={isCatOpen}
                            aria-label={`Toggle ${cat.title} services`}
                            onClick={() => setMobileCatSlug(isCatOpen ? null : cat.slug)}
                            className="p-1 text-muted hover:text-navy"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                isCatOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                        {isCatOpen && (
                          <div className="space-y-1 border-t border-line/70 px-3 py-2">
                            {cat.services.map((srv) => (
                              <Link
                                key={srv.slug}
                                to={`/services/${cat.slug}/${srv.slug}`}
                                className="block rounded-md px-2 py-1.5 text-xs font-medium text-body-slate hover:bg-brand-soft hover:text-brand"
                              >
                                {srv.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Expandable Industries */}
            <div className="rounded-xl border border-line bg-surface/60">
              <div className="flex items-center justify-between px-4 py-3">
                <NavLink to="/industries" className="text-base font-medium text-navy">
                  Industries
                </NavLink>
                <button
                  type="button"
                  aria-expanded={mobileAccordion === 'industries'}
                  aria-label="Expand industries list"
                  onClick={() =>
                    setMobileAccordion(
                      mobileAccordion === 'industries' ? null : 'industries'
                    )
                  }
                  className="rounded-lg p-1.5 text-body-slate hover:bg-white hover:text-navy"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileAccordion === 'industries' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
              {mobileAccordion === 'industries' && (
                <div className="grid grid-cols-1 gap-1 border-t border-line p-2">
                  {industries.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries/${ind.slug}`}
                      className="flex items-center gap-2.5 rounded-lg bg-white px-3 py-2.5 text-sm font-medium text-body-slate hover:text-brand"
                    >
                      <ServiceIcon name={ind.icon} className="h-4 w-4 text-brand" />
                      <span>{ind.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <NavLink
              to="/work"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-base font-medium ${
                  isActive ? 'bg-brand-soft text-brand' : 'text-navy hover:bg-surface'
                }`
              }
            >
              Our Work
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-base font-medium ${
                  isActive ? 'bg-brand-soft text-brand' : 'text-navy hover:bg-surface'
                }`
              }
            >
              About Us
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-base font-medium ${
                  isActive ? 'bg-brand-soft text-brand' : 'text-navy hover:bg-surface'
                }`
              }
            >
              Contact
            </NavLink>

            <div className="pt-3">
              <Button to="/book-a-call" className="w-full" size="lg">
                Book a Call
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
