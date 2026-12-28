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
  phone: '',
  company: '',
  services: [],
  budget: '',
  message: '',
  consent: false,
};

export function EnquiryForm({ defaultService = '', compact = false }) {
  const [form, setForm] = useState({
    ...initialForm,
    services: defaultService ? [defaultService] : [],
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [feedback, setFeedback] = useState(null);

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
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: '' }));
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a brief note about your project (at least 10 characters).';
    }
    if (!form.services.length) {
      next.services = 'Please select at least one service category.';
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
        title: 'Please review the highlighted fields.',
        detail: 'A few required details are missing or need correction before sending.',
      });
      return;
    }

    setErrors({});
    setStatus('submitting');
    setFeedback(null);

    try {
      const result = await submitEnquiry(form);
      setStatus('success');
      setFeedback({
        title: 'Enquiry received (frontend demo).',
        detail: `Reference: ${result.referenceId}. ${result.message}`,
      });
      setForm({
        ...initialForm,
        services: defaultService ? [defaultService] : [],
      });
    } catch (err) {
      setStatus('error');
      setFeedback({
        title: 'Could not submit right now.',
        detail: err.message || 'Please try again shortly.',
      });
    }
  };

  const inputBase = (hasError) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-navy placeholder:text-muted transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${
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
            autoComplete="name"
            value={form.fullName}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputBase(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
            Email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={inputBase(errors.email)}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+44 20 0000 0000"
            className={inputBase(false)}
          />
        </div>

        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy">
            Company name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={handleChange}
            placeholder="Company or brand name"
            className={inputBase(false)}
          />
        </div>
      </div>

      {/* Services Wanted */}
      <fieldset className="mt-6">
        <legend className="mb-2.5 block text-sm font-medium text-navy">
          Services wanted <span className="text-brand">*</span>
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
        {errors.services && (
          <p className="mt-1.5 text-xs text-red-600">{errors.services}</p>
        )}
      </fieldset>

      {/* Budget Range */}
      <div className="mt-6">
        <label htmlFor="budget" className="mb-1.5 block text-sm font-medium text-navy">
          Budget range
        </label>
        <select
          id="budget"
          name="budget"
          value={form.budget}
          onChange={handleChange}
          className={inputBase(false)}
        >
          <option value="">Select an indicative range</option>
          {siteConfig.budgetRanges.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div className="mt-6">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
          Message <span className="text-brand">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={compact ? 4 : 5}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your goals, timeline, and the channels or shoot deliverables you need."
          className={inputBase(errors.message)}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      {/* Consent */}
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
            I consent to {siteConfig.brandName} storing and reviewing this enquiry to respond to my request, in line with the{' '}
            <Link to="/privacy" className="font-medium text-brand underline hover:text-brand-hover">
              Privacy Policy
            </Link>
            . <span className="text-brand">*</span>
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs text-red-600">{errors.consent}</p>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={status === 'submitting'}
          className="w-full sm:w-auto"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending enquiry...
            </>
          ) : (
            <>
              Send Enquiry
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </Button>
        <p className="text-xs text-muted">
          Frontend preview only — ready for Node.js/Express API hookup.
        </p>
      </div>
    </form>
  );
}
