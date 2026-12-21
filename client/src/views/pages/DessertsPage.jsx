import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import DessertsSection from '../sections/DessertsSection';

export default function DessertsPage() {
  return (
    <div className="min-h-[calc(100vh-72px)] bg-brand-surface pt-14">
      <DessertsSection />

      {/* Minimal visit prompt */}
      <div className="bg-white py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
          <p className="text-sm font-medium text-brand-muted">
            Crafted chilled to order daily at Karunagappally.
          </p>
          <Link
            to="/store-location"
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-brand-surface px-7 py-3 text-sm font-semibold text-brand-ink shadow-sm transition hover:-translate-y-0.5 hover:border-brand-blue/40 hover:text-brand-blue"
          >
            <MapPin className="h-4 w-4 text-brand-blue" />
            Visit Store Location
          </Link>
        </div>
      </div>
    </div>
  );
}
