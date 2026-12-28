import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageCircle, Calendar, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EnquiryForm } from '../components/sections/EnquiryForm';
import { Button } from '../components/ui/Button';

export function ContactPage() {
  const [selectedDay, setSelectedDay] = useState(siteConfig.consultationSlots[0].day);
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const activeDayObj =
    siteConfig.consultationSlots.find((d) => d.day === selectedDay) ||
    siteConfig.consultationSlots[0];

  const handleConfirmSlot = () => {
    if (!selectedTime) return;
    setBookingConfirmed(true);
  };

  return (
    <>
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="container-site">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
              Contact &amp; Booking
            </p>
            <h1 className="font-display text-4xl font-extrabold leading-[1.1] text-navy sm:text-5xl">
              Book a free consultation or send a project brief.
            </h1>
            <p className="text-base leading-relaxed text-body-slate sm:text-lg">
              Use the enquiry form below for detailed project scopes, pick an indicative consultation slot, or reach us directly via email, phone, or WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <h2 className="mb-5 font-display text-2xl font-bold text-navy">
                Project Enquiry Form
              </h2>
              <EnquiryForm />
            </div>

            {/* Contact Details & WhatsApp */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-display text-xl font-bold text-navy">
                    Direct Contact Details
                  </h2>
                  <p className="mt-1.5 text-sm text-body-slate">
                    Replace placeholder details before live deployment.
                  </p>
                </div>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Email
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
                        Phone
                      </p>
                      <a
                        href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, '')}`}
                        className="font-medium text-navy hover:text-brand"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Studio Address
                      </p>
                      <p className="font-medium text-navy">
                        {siteConfig.contact.addressLine1}
                      </p>
                      <p className="text-body-slate">{siteConfig.contact.addressLine2}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-white text-brand">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        Office Hours
                      </p>
                      <p className="font-medium text-navy">{siteConfig.contact.hours}</p>
                    </div>
                  </li>
                </ul>

                <div className="border-t border-line pt-5">
                  <Button
                    href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    variant="navy"
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Chat on WhatsApp (Placeholder)
                  </Button>
                </div>
              </div>

              {/* Book a Consultation Calendar Section */}
              <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Calendar className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-bold text-navy">
                      Book a Free Consultation
                    </h2>
                    <p className="text-xs text-muted">
                      UI calendar placeholder — connect Calendly / Cal.com later
                    </p>
                  </div>
                </div>

                {bookingConfirmed ? (
                  <div className="mt-5 rounded-xl border border-brand/25 bg-brand-soft p-4 text-sm text-navy">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      <div>
                        <p className="font-semibold">
                          Slot preference selected: {selectedDay} at {selectedTime}
                        </p>
                        <p className="mt-1 text-xs text-body-slate">
                          Frontend preview only. Connect your scheduling provider or Node.js booking API to send live calendar invites.
                        </p>
                        <button
                          type="button"
                          onClick={() => setBookingConfirmed(false)}
                          className="mt-2 text-xs font-semibold text-brand underline"
                        >
                          Change slot
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        1. Choose Day
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {siteConfig.consultationSlots.map((slot) => (
                          <button
                            key={slot.day}
                            type="button"
                            onClick={() => {
                              setSelectedDay(slot.day);
                              setSelectedTime('');
                            }}
                            className={`rounded-xl border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                              selectedDay === slot.day
                                ? 'border-brand bg-brand-soft text-brand'
                                : 'border-line bg-surface text-navy hover:border-slate-300'
                            }`}
                          >
                            <span className="block">{slot.day.slice(0, 3)}</span>
                            <span className="mt-0.5 block text-[10px] font-normal text-muted">
                              {slot.date}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.1em] text-muted">
                        2. Choose Time (GMT)
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {activeDayObj.times.map((time) => (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={`rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                              selectedTime === time
                                ? 'border-navy bg-navy text-white'
                                : 'border-line bg-white text-navy hover:bg-surface'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>

                    <Button
                      variant="primary"
                      className="w-full"
                      disabled={!selectedTime}
                      onClick={handleConfirmSlot}
                    >
                      Request {selectedTime ? `${selectedDay} ${selectedTime}` : 'Time Slot'}
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
