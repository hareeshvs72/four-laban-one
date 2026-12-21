import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import OurNatureSection from '../sections/OurNatureSection';

export default function OurNaturePage() {
  return (
    <div className="min-h-[calc(100vh-72px)] bg-white pt-14">
      <OurNatureSection />

      {/* Minimal next-page bridge */}
      <div className="border-t border-slate-200/70 bg-brand-surface py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <p className="text-sm font-medium text-brand-muted">
            Ready to taste how these four principles come together?
          </p>
          <Link
            to="/desserts"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-blue px-7 py-3 text-sm font-semibold text-white shadow-pill transition hover:-translate-y-0.5 hover:bg-brand-blue-dark"
          >
            Browse Desserts
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
