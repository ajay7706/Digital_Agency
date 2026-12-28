import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';
import { serviceCategories } from '../../data/servicesData';
import { Button } from '../ui/Button';
import { ServiceIcon } from '../ui/ServiceIcon';

export function Header() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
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
    `text-sm font-medium transition-colors px-1 py-2 ${
      isActive ? 'text-brand' : 'text-body-slate hover:text-navy'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? 'border-line bg-white/95 backdrop-blur-md'
          : 'border-line/70 bg-white'
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between gap-4">
        {/* Agency Logo Placeholder */}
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

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {siteConfig.navigation.map((item) => {
            if (item.hasDropdown) {
              const isActive = location.pathname.startsWith('/services');
              return (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <NavLink
                      to={item.to}
                      className={`text-sm font-medium transition-colors py-2 ${
                        isActive
                          ? 'text-brand'
                          : 'text-body-slate hover:text-navy'
                      }`}
                    >
                      {item.label}
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-haspopup="menu"
                      aria-label="Toggle services menu"
                      onClick={() => setDropdownOpen((prev) => !prev)}
                      className={`p-1 rounded-md transition-colors ${
                        isActive
                          ? 'text-brand'
                          : 'text-muted hover:text-navy'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          dropdownOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {dropdownOpen && (
                    <div
                      role="menu"
                      className="absolute left-1/2 top-full w-[38rem] -translate-x-1/2 pt-3"
                    >
                      <div className="rounded-2xl border border-line bg-white p-4 shadow-[0_20px_48px_-20px_rgba(15,23,42,0.18)]">
                        <div className="mb-3 flex items-center justify-between border-b border-line px-2 pb-2.5">
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                            Six Core Disciplines
                          </span>
                          <Link
                            to="/services"
                            role="menuitem"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:text-brand-hover"
                          >
                            View all services
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {serviceCategories.map((cat) => (
                            <Link
                              key={cat.slug}
                              to={`/services/${cat.slug}`}
                              role="menuitem"
                              className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface"
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-white text-navy transition-colors group-hover:border-brand/30 group-hover:bg-brand-soft group-hover:text-brand">
                                <ServiceIcon name={cat.icon} className="h-4 w-4" />
                              </span>
                              <span className="space-y-0.5">
                                <span className="block font-display text-sm font-semibold text-navy group-hover:text-brand">
                                  {cat.title}
                                </span>
                                <span className="block line-clamp-2 text-xs leading-snug text-body-slate">
                                  {cat.keyServices[0]}
                                </span>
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

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <Button to={siteConfig.primaryCta.to} size="sm">
              {siteConfig.primaryCta.label}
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

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-line bg-white lg:hidden">
          <nav
            aria-label="Mobile"
            className="container-site max-h-[calc(100vh-5rem)] overflow-y-auto py-5 space-y-1"
          >
            {siteConfig.navigation.map((item) => {
              if (item.hasDropdown) {
                return (
                  <div key={item.label} className="rounded-xl border border-line bg-surface/50">
                    <div className="flex items-center justify-between px-4 py-3">
                      <NavLink
                        to={item.to}
                        className="text-base font-medium text-navy"
                      >
                        {item.label}
                      </NavLink>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        aria-label="Toggle service categories"
                        onClick={() => setMobileServicesOpen((prev) => !prev)}
                        className="rounded-lg p-1.5 text-body-slate hover:bg-white hover:text-navy"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileServicesOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="space-y-1 border-t border-line px-2 py-2">
                        {serviceCategories.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/services/${cat.slug}`}
                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-body-slate hover:bg-white hover:text-navy"
                          >
                            <ServiceIcon name={cat.icon} className="h-4 w-4 text-brand" />
                            <span>{cat.title}</span>
                          </Link>
                        ))}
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
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-brand-soft text-brand'
                        : 'text-navy hover:bg-surface'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}

            <div className="pt-4">
              <Button to={siteConfig.primaryCta.to} className="w-full" size="lg">
                {siteConfig.primaryCta.label}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
