import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import SearchBar from '../../components/common/SearchBar';
import PropertyGrid from '../../components/property/PropertyGrid';
import useProperty from '../../hooks/useProperty';
import { CheckCircle2, ShieldCheck, CreditCard, HelpCircle, Star, Sparkles } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();
  const { properties, vacantSoonProperties, loading, getProperties, getVacantSoon, setFilters } = useProperty();

  useEffect(() => {
    getProperties();
    getVacantSoon();
  }, [getProperties, getVacantSoon]);

  const handleSearchSubmit = (searchParams) => {
    setFilters({
      district: searchParams.district,
      type: searchParams.type,
      priceMax: searchParams.budget ? Number(searchParams.budget) : 100000
    });
    navigate('/properties');
  };

  return (
    <div className="space-y-16 pb-16 bg-background">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white py-24 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-xs font-bold uppercase tracking-widest text-secondary shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
            <span>Premium Rental Portal in Nepal</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-none text-white font-sans">
            Find Your Next Perfect Home with <span className="text-secondary">Hamro Ghar</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 font-medium max-w-2xl mx-auto leading-relaxed">
            Discover verified rooms, flats, and houses across Nepal. Connect directly with landlords, secure transparent bookings, and transact hassle-free.
          </p>
        </div>
      </section>

      {/* Search Widget */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SearchBar onSearch={handleSearchSubmit} />
      </div>

      {/* Vacant Soon Badges Row */}
      {vacantSoonProperties && vacantSoonProperties.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Available Immediately</h2>
              <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Properties becoming vacant in 1-2 days</p>
            </div>
            <Link to="/properties?vacantSoon=true" className="text-xs font-bold text-secondary hover:text-secondary-dark tracking-wider uppercase">
              Browse All Fast Moves &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vacantSoonProperties.slice(0, 3).map((prop) => (
              <div key={prop.id} className="relative bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md transition-all flex items-center gap-3">
                <img src={prop.images?.[0]} alt={prop.title} className="w-16 h-16 rounded-xl object-cover shrink-0 border border-gray-100" />
                <div className="min-w-0 flex-1">
                  <span className="bg-orange-50 text-orange-600 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider inline-block">Vacant soon</span>
                  <h4 className="font-bold text-gray-800 text-xs truncate leading-snug mt-0.5">{prop.title}</h4>
                  <p className="text-[10px] text-gray-400 font-semibold uppercase leading-none mt-0.5">{prop.address}</p>
                </div>
                <Link to={`/properties/${prop.id}`} className="text-xs font-bold text-secondary bg-secondary/5 px-3 py-2 rounded-lg hover:bg-secondary/10 shrink-0">
                  View
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Properties Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800">Featured Properties</h2>
          <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Curated rooms and apartments across prime Nepalese districts</p>
        </div>
        
        <PropertyGrid properties={properties.slice(0, 6)} loading={loading} />
      </section>

      {/* How It Works Section */}
      <section className="bg-white py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-800">How It Works</h2>
            <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Three simple steps to secure your perfect rental home</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="space-y-4">
              <div className="bg-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center text-primary font-bold text-xl mx-auto shadow-inner border border-primary/5">1</div>
              <h3 className="font-bold text-gray-800 text-base">Select & Explore</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto font-medium leading-relaxed">
                Filter by location, price, property type, or specific amenities to find the perfect listing.
              </p>
            </div>

            {/* Step 2 */}
            <div className="space-y-4">
              <div className="bg-secondary/5 w-16 h-16 rounded-2xl flex items-center justify-center text-secondary font-bold text-xl mx-auto shadow-inner border border-secondary/5">2</div>
              <h3 className="font-bold text-gray-800 text-base">Request Booking</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto font-medium leading-relaxed">
                Submit an inquiry directly to the verified landlord introducing yourself for safe auditing.
              </p>
            </div>

            {/* Step 3 */}
            <div className="space-y-4">
              <div className="bg-accent/5 w-16 h-16 rounded-2xl flex items-center justify-center text-accent font-bold text-xl mx-auto shadow-inner border border-accent/5">3</div>
              <h3 className="font-bold text-gray-800 text-base">Pay & Check-In</h3>
              <p className="text-xs text-gray-500 max-w-xs mx-auto font-medium leading-relaxed">
                Upon confirmation, settle payments digitally via eSewa or Khalti and secure your invoice instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Hamro Ghar Trust Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-xl sm:text-3xl font-bold text-gray-800">Why Hamro Ghar?</h2>
          <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">A transparent digital solution for rental disputes and payments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-gray-100 p-6 rounded-3xl space-y-3 shadow-sm hover:shadow-md transition-all">
            <ShieldCheck className="w-10 h-10 text-secondary" />
            <h3 className="font-bold text-gray-800 text-base">Verified Landlords & Users</h3>
            <p className="text-xs text-gray-500 leading-normal font-semibold">
              Landlords citizenship records and properties are inspected by administrators before listings appear.
            </p>
          </div>

          <div className="bg-white border border-gray-100 p-6 rounded-3xl space-y-3 shadow-sm hover:shadow-md transition-all">
            <CreditCard className="w-10 h-10 text-secondary" />
            <h3 className="font-bold text-gray-800 text-base">Digital Payment Trails</h3>
            <p className="text-xs text-gray-500 leading-normal font-semibold">
              Pay monthly rents digitally with standard local checkouts. Downloader receipts verify transactions.
            </p>
          </div>

          <div className="bg-white border border-gray-100 p-6 rounded-3xl space-y-3 shadow-sm hover:shadow-md transition-all">
            <HelpCircle className="w-10 h-10 text-secondary" />
            <h3 className="font-bold text-gray-800 text-base">Audit Dispute Resolution</h3>
            <p className="text-xs text-gray-500 leading-normal font-semibold">
              Audited complaint trackers mediate between tenants and owners. Assign inspectors for safety audits.
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary/5 py-16 border-y border-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center space-y-2">
            <h2 className="text-xl sm:text-3xl font-bold text-gray-800">What Our Users Say</h2>
            <p className="text-sm text-gray-400 font-semibold uppercase tracking-wider">Trusted by thousands of tenants and property owners</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between h-full">
              <p className="text-xs text-gray-600 leading-relaxed italic font-medium">
                "Finding a flat in Kathmandu is always incredibly stressful. Hamro Ghar verified listings allowed me to rent a beautiful studio flat in Jamsikhel, Lalitpur within two days. Digital rent receipts are also super convenient for tax filings!"
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="bg-primary/10 w-9 h-9 rounded-full flex items-center justify-center text-primary font-bold text-xs uppercase">RA</div>
                <div>
                  <h4 className="font-bold text-gray-800 text-xs leading-none">Ramesh Adhikari</h4>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-0.5 block">Tenant in Lalitpur</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-between h-full">
              <p className="text-xs text-gray-600 leading-relaxed italic font-medium">
                "I manage multiple flats in Kapan. Managing tenant requests, disputes, and monthly rents was previously a logistical nightmare. The dashboard, tenant verifications, and online eSewa invoices made property management completely automated."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="bg-secondary/10 w-9 h-9 rounded-full flex items-center justify-center text-secondary font-bold text-xs uppercase">HP</div>
                <div>
                  <h4 className="font-bold text-gray-800 text-xs leading-none">Hari Prasad Sharma</h4>
                  <span className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-0.5 block">Property Owner</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
