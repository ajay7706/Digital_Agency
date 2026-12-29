import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Send, Loader2 } from 'lucide-react';
import { serviceCategories } from '../../data/servicesData';
import { siteConfig } from '../../data/siteConfig';
import { submitEnquiry } from '../../api/client';
import { Button } from '../ui/Button';

const initialForm = {
  fullName: '',
  email: '',
  country: 'India',
  phoneCode: '+91',
  phone: '',
  company: '',
  currency: 'USD ($)',
  budget: '',
  services: [],
  message: '',
  consent: false,
};

export function EnquiryForm({ defaultService = '', compact = false }) {
  const [form, setForm] = useState({
    ...initialForm,
    services: defaultService ? [defaultService] : [],
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState(null);

  const budgetOptions =
    siteConfig.budgetRangesByCurrency[form.currency] ||
    siteConfig.budgetRangesByCurrency['USD ($)'];

  const toggleService = (title) => {
    setForm((prev) => {
      const exists = prev.services.includes(title);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== title)
          : [...prev.services, title],
      };
    });
    if (errors.services) setErrors((prev) => ({ ...prev, services: '' }));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'country') {
      const matched = siteConfig.countries.find((c) => c.name === value);
      setForm((prev) => ({
        ...prev,
        country: value,
        phoneCode: matched ? matched.code : prev.phoneCode,
        currency: matched ? matched.currency : prev.currency,
        budget: '',
      }));
      return;
    }
    if (name === 'currency') {
      setForm((prev) => ({ ...prev, currency: value, budget: '' }));
      return;
    }
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.services.length) {
      next.services = 'Please select at least one service category.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please describe your project requirements (at least 10 characters).';
    }
    if (!form.consent) {
      next.consent = 'Please confirm consent so we can respond to your enquiry.';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      setFeedback({
        title: 'Please check the highlighted fields.',
        detail: 'A few required details need attention before sending.',
      });
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback(null);

    try {
      const result = await submitEnquiry({
        ...form,
        fullPhone: `${form.phoneCode} ${form.phone}`.trim(),
      });
      setStatus('success');
      setFeedback({
        title: result.mode === 'demo' ? 'Enquiry validated (Demo Mode).' : 'Enquiry sent successfully.',
        detail: `Reference: ${result.referenceId}. ${result.message}`,
      });
      setForm({
        ...initialForm,
        services: defaultService ? [defaultService] : [],
      });
    } catch (err) {
      setStatus('error');
      setFeedback({
        title: 'Submission could not be completed.',
        detail: err.message || 'Please try again shortly.',
      });
    }
  };

  const inputBase = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${
      hasError ? 'border-red-400' : 'border-line'
    }`;

  if (status === 'success' && feedback) {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-center sm:p-10">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-bold text-navy">
          {feedback.title}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-body-slate">
          {feedback.detail}
        </p>
        <div className="mt-7">
          <Button variant="secondary" onClick={() => setStatus('idle')}>
            Send Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-line bg-white ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-9'
      }`}
    >
      {status === 'error' && feedback && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{feedback.title}</p>
            <p className="mt-0.5 text-xs text-red-700">{feedback.detail}</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-navy">
            Full name <span className="text-brand">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputBase(errors.fullName)}
          />
          {errors.fullName && <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
            Business email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputBase(errors.email)}
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="country" className="mb-1.5 block text-sm font-medium text-navy">
            Country
          </label>
          <select
            id="country"
            name="country"
            value={form.country}
            onChange={handleChange}
            className={inputBase(false)}
          >
            {siteConfig.countries.map((c) => (
              <option key={c.name} value={c.name}>
                {c.name} ({c.code})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
            Phone / WhatsApp
          </label>
          <div className="flex gap-2">
            <input
              aria-label="Country dial code"
              name="phoneCode"
              type="text"
              value={form.phoneCode}
              onChange={handleChange}
              className="w-20 shrink-0 rounded-xl border border-line bg-surface px-3 py-3 text-center text-sm font-medium text-navy focus:border-brand focus:outline-none"
            />
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="Phone number"
              className={inputBase(false)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy">
            Company name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="Company or brand name"
            className={inputBase(false)}
          />
        </div>

        <div>
          <label htmlFor="currency" className="mb-1.5 block text-sm font-medium text-navy">
            Preferred currency
          </label>
          <select
            id="currency"
            name="currency"
            value={form.currency}
            onChange={handleChange}
            className={inputBase(false)}
          >
            {siteConfig.currencies.map((cur) => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Exact 5 Service Categories */}
      <fieldset className="mt-6">
        <legend className="mb-2.5 block text-sm font-medium text-navy">
          Service categories <span className="text-brand">*</span>
        </legend>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceCategories.map((cat) => {
            const selected = form.services.includes(cat.title);
            return (
              <label
                key={cat.slug}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors sm:text-sm ${
                  selected
                    ? 'border-brand bg-brand-soft text-navy'
                    : 'border-line bg-surface/60 text-body-slate hover:border-slate-300'
                }`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleService(cat.title)}
                  className="h-4 w-4 rounded border-line text-brand focus:ring-brand"
                />
                <span>{cat.shortTitle}</span>
              </label>
            );
          })}
        </div>
        {errors.services && <p className="mt-1.5 text-xs text-red-600">{errors.services}</p>}
      </fieldset>

      <div className="mt-6">
        <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-navy">
          Indicative budget ({form.currency})
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={handleChange}
          className={inputBase(false)}
        >
          <option value="">Select an indicative range</option>
          {budgetOptions.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
          Project requirements <span className="text-brand">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 4 : 5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us what you are building, key integrations, target markets, and preferred timeline."
          className={inputBase(errors.message)}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
      </div>

      <div className="mt-5">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-body-slate sm:text-sm">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={form.consent}
            onChange={handleChange}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-brand focus:ring-brand"
          />
          <span>
            I agree to {siteConfig.brandName} processing this enquiry to respond to my request, per the{' '}
            <Link to="/privacy" className="font-medium text-brand underline hover:text-brand-hover">
              Privacy Policy
            </Link>
            . <span className="text-brand">*</span>
          </span>
        </label>
        {errors.consent && <p className="mt-1.5 text-xs text-red-600">{errors.consent}</p>}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" disabled={status === 'submitting'} className="w-full sm:w-auto">
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Submit Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-xs text-muted">
          Frontend demo mode until <code className="font-mono">VITE_API_BASE_URL</code> is connected.
        </p>
      </div>
    </form>
  );
}
