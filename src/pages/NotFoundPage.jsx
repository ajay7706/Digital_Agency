import { ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container-site max-w-xl text-center">
        <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-brand">
          404 — Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-navy">
          We could not find that page.
        </h1>
        <p className="mt-4 text-base text-body-slate">
          The page you are looking for may have moved or the URL may be incomplete.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button to="/" variant="primary">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Button>
          <Button to="/services" variant="secondary">
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
