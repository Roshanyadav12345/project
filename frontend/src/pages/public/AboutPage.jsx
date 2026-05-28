import { Link } from 'react-router-dom';
import { Home, ShieldCheck, Heart, Sparkles, PhoneCall } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-12 bg-background">
      {/* Intro */}
      <div className="text-center space-y-4">
        <div className="bg-primary/5 w-16 h-16 rounded-3xl flex items-center justify-center text-primary mx-auto shadow-inner">
          <Home className="w-8 h-8" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 tracking-tight leading-none">
          About <span className="text-secondary">Hamro Ghar (हाम्रो घर)</span>
        </h1>
        <p className="text-base text-gray-500 max-w-xl mx-auto font-semibold leading-relaxed">
          The unified, transparent digital ecosystem designed specifically for the Nepalese residential rental market.
        </p>
      </div>

      {/* Main Description */}
      <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6 text-sm text-gray-600 font-semibold leading-relaxed">
        <p>
          In Nepal, finding a rental apartment or room has traditionally relied on chaotic word-of-mouth recommendations, unverified brokers, and hand-drawn agreements. Security deposits are frequently disputed, and landlords often struggle with erratic rent collection schedules and unvetted tenant backgrounds.
        </p>
        <p>
          <strong>Hamro Ghar</strong> was built to bridge this massive gap. We offer a digital platform where tenants can browse verified properties centered on active coordinates using Leaflet maps, and transact transparently using digital payment systems (eSewa & Khalti).
        </p>
        <p>
          Our mission is to establish trust, eliminate unverified middlemen, and provide a legal, structured, and pleasant experience for both tenants and property owners across all seven provinces of Nepal.
        </p>
      </div>

      {/* Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-3">
          <ShieldCheck className="w-10 h-10 text-secondary mx-auto" />
          <h3 className="font-bold text-gray-800 text-sm">Audited Verification</h3>
          <p className="text-xs text-gray-500 font-semibold leading-normal">
            Property layouts and citizenship certificates are reviewed by administrators prior to listing activation.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-3">
          <Heart className="w-10 h-10 text-secondary mx-auto" />
          <h3 className="font-bold text-gray-800 text-sm">Dispute Mediation</h3>
          <p className="text-xs text-gray-500 font-semibold leading-normal">
            We provide structured complaint channels with administrative inspector audits to resolve grievances.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center space-y-3">
          <Sparkles className="w-10 h-10 text-secondary mx-auto" />
          <h3 className="font-bold text-gray-800 text-sm">Digital Ledger</h3>
          <p className="text-xs text-gray-500 font-semibold leading-normal">
            Track rent receipts, bookings archives, and invoices in a centralized, secure database.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-primary text-white rounded-3xl p-8 text-center space-y-6 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="space-y-2 relative z-10">
          <h3 className="text-xl font-extrabold tracking-tight">Ready to Find Your Home?</h3>
          <p className="text-xs text-gray-300 font-medium max-w-sm mx-auto">
            Browse rooms, flats, and apartments in Kathmandu, Lalitpur, Bhaktapur, and Pokhara lakeside now.
          </p>
        </div>

        <div className="flex gap-4 items-center justify-center relative z-10">
          <Link
            to="/properties"
            className="bg-secondary hover:bg-secondary-dark text-white rounded-xl font-bold px-6 py-3 text-xs shadow-lg shadow-secondary/10 transition-colors cursor-pointer"
          >
            Explore Properties
          </Link>
          <Link
            to="/contact"
            className="border border-white/20 hover:bg-white/10 text-white rounded-xl font-bold px-6 py-3 text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Contact Support</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
