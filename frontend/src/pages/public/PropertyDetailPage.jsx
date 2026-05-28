import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import PropertyDetailHero from '../../components/property/PropertyDetailHero';
import PropertyAmenities from '../../components/property/PropertyAmenities';
import PropertyMap from '../../components/property/PropertyMap';
import PropertyImageGallery from '../../components/property/PropertyImageGallery';
import BookingRequestForm from '../../components/booking/BookingRequestForm';
import ComplaintForm from '../../components/complaint/ComplaintForm';
import useProperty from '../../hooks/useProperty';
import useBooking from '../../hooks/useBooking';
import useComplaint from '../../hooks/useComplaint';
import useAuth from '../../hooks/useAuth';
import { CheckCircle, Phone, Calendar, User, Layout, Eye, ShieldAlert, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const { selectedProperty, loading, getPropertyDetail } = useProperty();
  const { requestBooking } = useBooking();
  const { raiseComplaint } = useComplaint();

  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [complaintModalOpen, setComplaintModalOpen] = useState(false);

  useEffect(() => {
    getPropertyDetail(id);
  }, [id, getPropertyDetail]);

  const handleBookingSubmit = async (message) => {
    try {
      await requestBooking({
        propertyId: selectedProperty.id,
        propertyTitle: selectedProperty.title,
        propertyAddress: selectedProperty.address,
        rentAmount: selectedProperty.rent,
        ownerName: selectedProperty.owner?.fullName,
        message
      });
    } catch (err) {
      console.error(err);
    }
  };

  const handleComplaintSubmit = async (formData) => {
    try {
      await raiseComplaint(formData);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse space-y-8">
        <div className="h-6 bg-gray-200 rounded w-1/4"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 h-96 bg-gray-200 rounded-3xl"></div>
          <div className="h-96 bg-gray-200 rounded-3xl"></div>
        </div>
      </div>
    );
  }

  if (!selectedProperty) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-4">
        <h3 className="text-xl font-bold text-gray-800">Property Not Found</h3>
        <Link to="/properties" className="text-sm font-bold text-secondary inline-flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" />
          Back to Listings
        </Link>
      </div>
    );
  }

  const { title, description, district, address, size, floor, furnished, amenities, owner, lat, lng, images } = selectedProperty;

  return (
    <div className="bg-background pb-16">
      {/* Title Detail Hero */}
      <PropertyDetailHero property={selectedProperty} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb back navigation */}
        <Link
          to="/properties"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Listings</span>
        </Link>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main left details column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Image Gallery */}
            <PropertyImageGallery images={images} />

            {/* Description Card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-800 text-lg">About this Property</h3>
              <p className="text-sm text-gray-600 leading-relaxed font-medium">
                {description}
              </p>
            </div>

            {/* Core facts table */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-800 text-lg">Property Specifications</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                <div className="bg-gray-50 border border-gray-100 p-3 rounded-2xl shadow-sm">
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">Floor Level</span>
                  <span className="block text-sm font-extrabold text-gray-800 mt-1">{floor === 0 ? 'Ground' : `${floor}th Floor`}</span>
                </div>
                <div className="bg-gray-50 border border-gray-100 p-3 rounded-2xl shadow-sm">
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">Size Area</span>
                  <span className="block text-sm font-extrabold text-gray-800 mt-1">{size}</span>
                </div>
                <div className="bg-gray-50 border border-gray-100 p-3 rounded-2xl shadow-sm">
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">Furnished</span>
                  <span className="block text-sm font-extrabold text-gray-800 mt-1 capitalize">{furnished}</span>
                </div>
                <div className="bg-gray-50 border border-gray-100 p-3 rounded-2xl shadow-sm">
                  <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">District</span>
                  <span className="block text-sm font-extrabold text-gray-800 mt-1">{district}</span>
                </div>
              </div>
            </div>

            {/* Amenities Grid */}
            <PropertyAmenities amenities={amenities} />

            {/* OpenStreetMap leaf widget */}
            <PropertyMap lat={lat} lng={lng} title={title} />
          </div>

          {/* Sidebar Panel cards */}
          <div className="space-y-6">
            {/* Booking action card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-lg space-y-5">
              <div className="space-y-1">
                <h4 className="font-bold text-gray-800 text-base">Booking Inquiries</h4>
                <p className="text-xs text-gray-400 font-semibold leading-normal">Interested in renting? Submit a booking query directly to the landlord.</p>
              </div>

              {isAuthenticated ? (
                user?.role === 'TENANT' ? (
                  <button
                    onClick={() => setBookingModalOpen(true)}
                    className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl py-3.5 font-bold shadow-md shadow-primary/10 transition-colors cursor-pointer text-sm"
                  >
                    Request Booking Lease
                  </button>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-3 border border-gray-100 text-center">
                    <p className="text-xs font-semibold text-gray-500 leading-normal">
                      Only logged in <strong>Tenants</strong> can request bookings on this platform.
                    </p>
                  </div>
                )
              ) : (
                <Link
                  to="/login"
                  className="w-full bg-primary hover:bg-primary-dark text-white rounded-xl py-3.5 font-bold shadow-md shadow-primary/10 transition-colors text-center text-sm block cursor-pointer"
                >
                  Sign In to Request Rent
                </Link>
              )}
            </div>

            {/* Owner card */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <h4 className="font-bold text-gray-800 text-base">Property Landlord</h4>
              
              <div className="flex items-center gap-3">
                <div className="bg-secondary/10 w-11 h-11 rounded-full flex items-center justify-center text-secondary font-bold text-lg uppercase">
                  {owner?.fullName?.charAt(0) || <User className="w-5 h-5" />}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <h5 className="font-bold text-gray-800 text-sm truncate leading-snug">{owner?.fullName}</h5>
                    {owner?.verified && (
                      <span className="bg-accent/10 text-accent rounded-full p-0.5" title="Verified Owner">
                        <CheckCircle className="w-3.5 h-3.5 fill-current text-white bg-accent rounded-full" />
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mt-0.5">HAMRO GHAR LANDLORD</span>
                </div>
              </div>

              {/* Secure Phone Display */}
              <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-2">
                <span className="block text-[9px] font-bold text-gray-400 uppercase tracking-widest">Mobile Number</span>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-700">
                  <Phone className="w-4 h-4 text-secondary shrink-0" />
                  <span>{isAuthenticated ? owner?.phone : '98XXXXXXXX (Login to view)'}</span>
                </div>
              </div>
            </div>

            {/* Complaints portal box */}
            {isAuthenticated && user?.role === 'TENANT' && (
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-3.5">
                <div className="flex items-center gap-2 text-error">
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                  <h4 className="font-bold text-gray-800 text-sm">Dispute Resolution</h4>
                </div>
                <p className="text-[11px] text-gray-500 font-semibold leading-normal">
                  Facing maintenance issues, neighbor conduct disturbances or payment disputes? Submit a formal ticket.
                </p>
                <button
                  onClick={() => setComplaintModalOpen(true)}
                  className="w-full border border-gray-200 hover:bg-red-50 hover:text-red-600 hover:border-red-100 text-gray-600 rounded-xl py-2 px-3 font-bold transition-all text-xs cursor-pointer"
                >
                  Raise Rental Complaint
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Booking inquiry Modal */}
      {bookingModalOpen && (
        <BookingRequestForm
          property={selectedProperty}
          onClose={() => setBookingModalOpen(false)}
          onSubmitRequest={handleBookingSubmit}
        />
      )}

      {/* Complaint filing Modal */}
      {complaintModalOpen && (
        <ComplaintForm
          properties={[selectedProperty]}
          onClose={() => setComplaintModalOpen(false)}
          onSubmitComplaint={handleComplaintSubmit}
        />
      )}
    </div>
  );
}
