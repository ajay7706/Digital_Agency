import { useMemo, useState } from 'react';
import { Calendar, Clock, Globe2, CheckCircle2, AlertCircle, Info, Loader2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { serviceCategories } from '../data/servicesData';
import { submitBookingRequest } from '../api/client';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

const CALENDLY_URL = import.meta.env.VITE_CALENDLY_URL || '';

function detectUserTimezone() {
  try {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return detected || 'Asia/Kolkata';
  } catch {
    return 'Asia/Kolkata';
  }
}

function getNextBusinessDays(count = 6) {
  const days = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (days.length < count) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) {
      days.push(d.toISOString().split('T')[0]);
    }
    d.setDate(d.getDate() + 1);
  }
  return days;
}

const timePreferences = [
  '09:30',
  '10:30',
  '11:30',
  '13:30',
  '15:00',
  '16:30',
  '18:00',
  '19:30',
];

export function BookCallPage() {
  const detectedTz = useMemo(() => detectUserTimezone(), []);
  const suggestedDates = useMemo(() => getNextBusinessDays(6), []);

  const timezoneOptions = useMemo(() => {
    const exists = siteConfig.timezones.some((t) => t.value === detectedTz);
    return exists
      ? siteConfig.timezones
      : [{ value: detectedTz, label: `Detected (${detectedTz})` }, ...siteConfig.timezones];
  }, [detectedTz]);

  const [form, setForm] = useState({
    duration: '30',
    timezone: detectedTz,
    preferredDate: suggestedDates[0],
    preferredTime: '',
    name: '',
    email: '',
    company: '',
    country: 'India',
    phoneCode: '+91',
    phone: '',
    serviceCategory: serviceCategories[0].title,
    projectDescription: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'country') {
      const matched = siteConfig.countries.find((c) => c.name === value);
      setForm((prev) => ({
        ...prev,
        country: value,
        phoneCode: matched ? matched.code : prev.phoneCode,
      }));
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const next = {};
    if (!form.preferredDate) next.preferredDate = 'Please select a preferred date.';
    if (!form.preferredTime) next.preferredTime = 'Please select a preferred time.';
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your business email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid business email.';
    }
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 10) {
      next.projectDescription = 'Please share a brief overview (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      setStatus('error');
      return;
    }
    setErrors({});
    setStatus('submitting');
    try {
      const res = await submitBookingRequest({
        ...form,
        fullPhone: `${form.phoneCode} ${form.phone}`.trim(),
      });
      setResult(res);
      setStatus('success');
    } catch (err) {
      setErrors({ global: err.message || 'Unable to submit booking request.' });
      setStatus('error');
    }
  };

  const inputCls = (err) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20 ${
      err ? 'border-red-400' : 'border-line'
    }`;

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Book a Call' }]} />
          <div className="max-w-3xl space-y-4">
            <Badge tone="blue">Global Consultation Booking</Badge>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Book a 15- or 30-minute discovery call.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Choose your meeting length, timezone, preferred date, and service topic. Timezone auto-detected: <strong className="text-navy">{detectedTz}</strong>.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          {/* Transparent integration status banner */}
          {!CALENDLY_URL && (
            <div className="mb-8 flex items-start gap-3 rounded-2xl border border-brand/25 bg-brand-soft p-5 text-sm text-navy">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-semibold">
                  Calendar Integration Notice — Request Mode Active
                </p>
                <p className="text-xs leading-relaxed text-body-slate sm:text-sm">
                  Real-time two-way calendar sync is not yet connected in this frontend-only repository. This form validates your preferred slot honestly as a <strong>booking request</strong> without pretending to check live Google/Outlook availability. Set <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs">VITE_CALENDLY_URL</code> (Calendly / Cal.com) to embed live slot booking automatically.
                </p>
              </div>
            </div>
          )}

          {CALENDLY_URL ? (
            <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
              <iframe
                title="Live Call Booking Calendar"
                src={CALENDLY_URL}
                className="h-[720px] w-full border-0"
                loading="lazy"
              />
            </div>
          ) : status === 'success' && result ? (
            <div className="mx-auto max-w-2xl rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand">
                <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-display text-3xl font-bold text-navy">
                Booking Request Received
              </h2>
              <p className="mt-2 text-sm font-medium text-brand">
                Reference: {result.referenceId}
              </p>
              <div className="mt-6 grid gap-3 rounded-2xl border border-line bg-white p-5 text-left text-sm sm:grid-cols-2">
                <div>
                  <span className="block text-xs text-muted">Duration</span>
                  <strong className="text-navy">{form.duration} Minutes</strong>
                </div>
                <div>
                  <span className="block text-xs text-muted">Date &amp; Time Preference</span>
                  <strong className="text-navy">
                    {form.preferredDate} at {form.preferredTime}
                  </strong>
                </div>
                <div>
                  <span className="block text-xs text-muted">Timezone</span>
                  <strong className="text-navy">{form.timezone}</strong>
                </div>
                <div>
                  <span className="block text-xs text-muted">Service Topic</span>
                  <strong className="text-navy">{form.serviceCategory}</strong>
                </div>
              </div>
              <p className="mx-auto mt-5 max-w-lg text-xs leading-relaxed text-body-slate sm:text-sm">
                {result.message}
              </p>
              <div className="mt-7 flex justify-center gap-3">
                <Button variant="secondary" onClick={() => setStatus('idle')}>
                  Submit Another Request
                </Button>
                <Button to="/">Return Home</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="grid gap-8 lg:grid-cols-12">
              {/* Left Column: Date, Duration, Timezone, Time Preference */}
              <div className="space-y-6 lg:col-span-5">
                <div className="rounded-2xl border border-line bg-surface p-6 space-y-6">
                  <div>
                    <label className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-navy">
                      <Clock className="h-4 w-4 text-brand" />
                      Meeting Duration
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {['15', '30'].map((mins) => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, duration: mins }))}
                          className={`rounded-xl border py-3 text-sm font-semibold transition-colors ${
                            form.duration === mins
                              ? 'border-brand bg-brand text-white'
                              : 'border-line bg-white text-navy hover:border-brand/40'
                          }`}
                        >
                          {mins} Minutes
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="timezone" className="mb-2 flex items-center gap-2 text-sm font-semibold text-navy">
                      <Globe2 className="h-4 w-4 text-brand" />
                      Timezone
                    </label>
                    <select
                      id="timezone"
                      name="timezone"
                      value={form.timezone}
                      onChange={handleChange}
                      className={inputCls(false)}
                    >
                      {timezoneOptions.map((tz) => (
                        <option key={tz.value} value={tz.value}>
                          {tz.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="mb-2 flex items-center gap-2 text-sm font-semibold text-navy">
                      <Calendar className="h-4 w-4 text-brand" />
                      Preferred Date
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      min={suggestedDates[0]}
                      value={form.preferredDate}
                      onChange={handleChange}
                      className={inputCls(errors.preferredDate)}
                    />
                    {errors.preferredDate && (
                      <p className="mt-1 text-xs text-red-600">{errors.preferredDate}</p>
                    )}
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {suggestedDates.slice(0, 4).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, preferredDate: d }))}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                            form.preferredDate === d
                              ? 'border-navy bg-navy text-white'
                              : 'border-line bg-white text-body-slate hover:border-brand/40'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-semibold text-navy">
                      Preferred Time Window <span className="text-brand">*</span>
                    </p>
                    <p className="mb-2.5 text-[11px] text-muted">
                      Request slot in selected timezone — confirmed via email after calendar hookup.
                    </p>
                    <div className="grid grid-cols-4 gap-2">
                      {timePreferences.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => {
                            setForm((p) => ({ ...p, preferredTime: slot }));
                            if (errors.preferredTime) setErrors((p) => ({ ...p, preferredTime: '' }));
                          }}
                          className={`rounded-xl border py-2 text-xs font-semibold transition-colors ${
                            form.preferredTime === slot
                              ? 'border-navy bg-navy text-white'
                              : 'border-line bg-white text-navy hover:border-brand/40'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.preferredTime && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.preferredTime}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Business Details */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl border border-line bg-white p-6 sm:p-8 space-y-5">
                  <h2 className="font-display text-2xl font-bold text-navy">
                    Your Details
                  </h2>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>
                        {errors.global || 'Please review the required fields before submitting.'}
                      </span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-navy">
                        Full name <span className="text-brand">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={inputCls(errors.name)}
                      />
                      {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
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
                        className={inputCls(errors.email)}
                      />
                      {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-navy">
                        Company
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Company name"
                        className={inputCls(false)}
                      />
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
                        className={inputCls(false)}
                      >
                        {siteConfig.countries.map((c) => (
                          <option key={c.name} value={c.name}>
                            {c.name} ({c.code})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
                      Phone / WhatsApp (Optional)
                    </label>
                    <div className="flex gap-2">
                      <input
                        aria-label="Country code"
                        name="phoneCode"
                        value={form.phoneCode}
                        onChange={handleChange}
                        className="w-20 rounded-xl border border-line bg-surface px-3 py-3 text-center text-sm font-medium text-navy"
                      />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="Phone number"
                        className={inputCls(false)}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="serviceCategory" className="mb-1.5 block text-sm font-medium text-navy">
                      Service category
                    </label>
                    <select
                      id="serviceCategory"
                      name="serviceCategory"
                      value={form.serviceCategory}
                      onChange={handleChange}
                      className={inputCls(false)}
                    >
                      {serviceCategories.map((cat) => (
                        <option key={cat.slug} value={cat.title}>
                          {cat.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="projectDescription" className="mb-1.5 block text-sm font-medium text-navy">
                      Project description <span className="text-brand">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={4}
                      value={form.projectDescription}
                      onChange={handleChange}
                      placeholder="Briefly describe your goals, current challenges, or target launch window."
                      className={inputCls(errors.projectDescription)}
                    />
                    {errors.projectDescription && (
                      <p className="mt-1 text-xs text-red-600">{errors.projectDescription}</p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={status === 'submitting'}
                    className="w-full"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Submitting request…
                      </>
                    ) : (
                      `Request ${form.duration}-Min Discovery Call`
                    )}
                  </Button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
