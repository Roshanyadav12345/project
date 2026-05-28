import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDropzone } from 'react-dropzone';
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import useProperty from '../../hooks/useProperty';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { NEPAL_DISTRICTS } from '../../utils/constants';
import { ArrowLeft, ArrowRight, Save, Image as ImageIcon, CheckSquare, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

const schema = z.object({
  title: z.string().min(5, { message: "Title must be at least 5 characters" }),
  type: z.enum(['room', 'flat', 'house']),
  description: z.string().min(15, { message: "Description must be at least 15 characters" }),
  floor: z.number().min(0, { message: "Floor must be 0 (ground) or higher" }),
  size: z.string().min(3, { message: "Please specify area size (e.g. 800 sq ft)" }),
  rent: z.number().min(100, { message: "Rent must be at least NPR 100" }),
  deposit: z.number().min(0, { message: "Deposit must be 0 or higher" }),
  district: z.string().min(1, { message: "Please select district" }),
  address: z.string().min(5, { message: "Please enter specific address" }),
  lat: z.number().optional(),
  lng: z.number().optional(),
  availableFrom: z.string().min(1, { message: "Please specify move-in date" }),
  vacantSoon: z.boolean().default(false)
});

// Map click handler component
function MapClickEvents({ onMapClick, position }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    }
  });
  return position ? <Marker position={position} /> : null;
}

export default function OwnerAddProperty() {
  const navigate = useNavigate();
  const { createProperty } = useProperty();
  const [step, setStep] = useState(1); // 1: Basic Info, 2: Location, 3: Amenities, 4: Photos, 5: Availability
  const [photos, setPhotos] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const { register, handleSubmit, setValue, watch, trigger, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      type: 'flat',
      floor: 1,
      rent: 15000,
      deposit: 15000,
      vacantSoon: false,
      availableFrom: new Date().toISOString().split('T')[0]
    }
  });

  const watchLat = watch('lat');
  const watchLng = watch('lng');
  const watchVacant = watch('vacantSoon');

  const onDrop = useCallback((acceptedFiles) => {
    // Add photos preview
    const previewList = acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    }));
    setPhotos(prev => [...prev, ...previewList].slice(0, 8)); // Max 8 photos
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 8
  });

  const handleMapClick = (lat, lng) => {
    setValue('lat', lat);
    setValue('lng', lng);
    toast.success(`Marker placed at: ${lat.toFixed(4)}, ${lng.toFixed(4)}`);
  };

  const handleAmenityToggle = (id) => {
    setSelectedAmenities(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleNextStep = async () => {
    if (step === 1) {
      const isValid = await trigger(['title', 'type', 'description', 'floor', 'size', 'rent', 'deposit']);
      if (isValid) setStep(2);
    } else if (step === 2) {
      const isValid = await trigger(['district', 'address']);
      if (isValid) setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      if (photos.length === 0) {
        toast.error("Please upload at least 1 photo for listings");
        return;
      }
      setStep(5);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.entries(data).forEach(([key, val]) => {
      formData.append(key, val);
    });
    formData.append('amenities', JSON.stringify(selectedAmenities));
    photos.forEach((file) => {
      formData.append('images', file);
    });

    try {
      await createProperty(formData);
      navigate('/owner/properties');
    } catch (err) {
      console.error(err);
    }
  };

  const amenitiesList = [
    { id: 'wifi', label: 'WiFi / Internet' },
    { id: 'water', label: '24/7 Water Supply' },
    { id: 'electricity', label: 'Backup Electricity' },
    { id: 'parking', label: 'Dedicated Parking' },
    { id: 'kitchen', label: 'Kitchen Area' },
    { id: 'laundry', label: 'Washing Machine' },
    { id: 'furnished', label: 'Fully Furnished' },
    { id: 'pets', label: 'Pet Friendly' }
  ];

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <Sidebar />

      <main className="flex-grow p-6 md:p-8 space-y-6 overflow-y-auto max-w-5xl">
        {/* Header */}
        <div className="border-b border-gray-100 pb-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 tracking-tight">Add New Property</h1>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">List your room, flat, or apartment on our portal</p>
        </div>

        {/* Stepper Progress */}
        <div className="flex items-center justify-between relative max-w-xl mx-auto pb-4">
          <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 pointer-events-none z-0"></div>
          {Array.from({ length: 5 }).map((_, idx) => (
            <div key={idx} className="flex flex-col items-center relative z-10 space-y-1">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border transition-all ${
                  step === idx + 1
                    ? 'bg-primary border-primary text-white ring-4 ring-primary/10'
                    : step > idx + 1
                    ? 'bg-accent border-accent text-white'
                    : 'bg-white border-gray-200 text-gray-400'
                }`}
              >
                {idx + 1}
              </div>
            </div>
          ))}
        </div>

        {/* Multi-step Form */}
        <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm max-w-3xl">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {/* STEP 1: BASIC INFO */}
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-800 text-base border-b border-gray-50 pb-2">Step 1: Basic Specifications</h3>

                {/* Title */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Property Title</label>
                  <input
                    type="text"
                    {...register('title')}
                    placeholder="e.g. Spacious Studio Flat near Patan Hospital"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                  {errors.title && <p className="text-xs text-error font-semibold">⚠️ {errors.title.message}</p>}
                </div>

                {/* Type & Size */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Property Type</label>
                    <select
                      {...register('type')}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-white font-semibold"
                    >
                      <option value="room">Single Room</option>
                      <option value="flat">Flat / Apartment</option>
                      <option value="house">Entire House</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Area Size</label>
                    <input
                      type="text"
                      {...register('size')}
                      placeholder="e.g. 850 sq. ft."
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                    />
                    {errors.size && <p className="text-xs text-error font-semibold">⚠️ {errors.size.message}</p>}
                  </div>
                </div>

                {/* Rent & Deposit */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Monthly Rent (NPR)</label>
                    <input
                      type="number"
                      {...register('rent', { valueAsNumber: true })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                    />
                    {errors.rent && <p className="text-xs text-error font-semibold">⚠️ {errors.rent.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Security Deposit (NPR)</label>
                    <input
                      type="number"
                      {...register('deposit', { valueAsNumber: true })}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                    />
                  </div>
                </div>

                {/* Description & Floor */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Floor Level</label>
                    <input
                      type="number"
                      {...register('floor', { valueAsNumber: true })}
                      placeholder="e.g. 2"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Property Description</label>
                  <textarea
                    {...register('description')}
                    rows="4"
                    placeholder="Describe specific features (e.g. sunny flat with water tank...)"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  ></textarea>
                  {errors.description && <p className="text-xs text-error font-semibold">⚠️ {errors.description.message}</p>}
                </div>
              </div>
            )}

            {/* STEP 2: LOCATION */}
            {step === 2 && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-800 text-base border-b border-gray-50 pb-2">Step 2: Location Map Coordinates</h3>

                {/* District & Specific Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">District</label>
                    <select
                      {...register('district')}
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-white font-semibold"
                    >
                      <option value="">Select District</option>
                      {NEPAL_DISTRICTS.map(d => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                    {errors.district && <p className="text-xs text-error font-semibold">⚠️ {errors.district.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Address Location</label>
                    <input
                      type="text"
                      {...register('address')}
                      placeholder="e.g. Sanepa Ward 2, Lalitpur"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                    />
                    {errors.address && <p className="text-xs text-error font-semibold">⚠️ {errors.address.message}</p>}
                  </div>
                </div>

                {/* Map Coordinates Picker */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-secondary" />
                    <span>Place Pin on Leaflet Map (Click to Set Coordinate)</span>
                  </label>
                  <div className="h-72 rounded-2xl overflow-hidden border border-gray-100 relative">
                    <MapContainer
                      center={[27.7172, 85.3240]} // Default center of Kathmandu
                      zoom={12}
                      scrollWheelZoom={false}
                      className="w-full h-full"
                    >
                      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                      <MapClickEvents
                        onMapClick={handleMapClick}
                        position={watchLat && watchLng ? [watchLat, watchLng] : null}
                      />
                    </MapContainer>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold">
                    <span>Lat: {watchLat?.toFixed(6) || 'Not set'}</span>
                    <span>Lng: {watchLng?.toFixed(6) || 'Not set'}</span>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: AMENITIES */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-800 text-base border-b border-gray-50 pb-2">Step 3: Amenities Checklists</h3>

                <div className="grid grid-cols-2 gap-4">
                  {amenitiesList.map((item) => {
                    const checked = selectedAmenities.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleAmenityToggle(item.id)}
                        className={`p-4 border rounded-2xl font-semibold text-xs flex items-center justify-between transition-all cursor-pointer ${
                          checked
                            ? 'bg-primary/5 border-primary/20 text-primary shadow-sm'
                            : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        <span>{item.label}</span>
                        <CheckSquare className={`w-4 h-4 shrink-0 ${checked ? 'text-primary' : 'text-gray-300'}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 4: PHOTOS */}
            {step === 4 && (
              <div className="space-y-4">
                <h3 className="font-bold text-gray-800 text-base border-b border-gray-50 pb-2">Step 4: Image Attachments</h3>

                {/* Dropzone */}
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-3xl p-8 text-center cursor-pointer transition-all ${
                    isDragActive ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input {...getInputProps()} />
                  <ImageIcon className="w-10 h-10 text-gray-400 mx-auto mb-2" />
                  <p className="text-xs text-gray-600 font-bold">Drag 'n' drop house pictures here, or browse files</p>
                  <p className="text-[10px] text-gray-400 font-semibold mt-1">Upload up to 8 images (JPG, PNG)</p>
                </div>

                {/* Preview Grid */}
                {photos.length > 0 && (
                  <div className="grid grid-cols-4 gap-3 pt-4">
                    {photos.map((file, idx) => (
                      <div key={idx} className="h-20 rounded-xl overflow-hidden border border-gray-100 relative group">
                        <img src={file.preview} alt="preview" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setPhotos(prev => prev.filter((_, i) => i !== idx))}
                          className="absolute inset-0 bg-black/40 items-center justify-center text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity flex cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* STEP 5: AVAILABILITY */}
            {step === 5 && (
              <div className="space-y-5">
                <h3 className="font-bold text-gray-800 text-base border-b border-gray-50 pb-2">Step 5: Move-in Availability</h3>

                {/* Calendar date available */}
                <div className="space-y-1.5 max-w-sm">
                  <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-wider">Available From Date</label>
                  <input
                    type="date"
                    {...register('availableFrom')}
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none text-gray-700 bg-gray-50/30 font-semibold"
                  />
                </div>

                {/* Vacant switch */}
                <label className="flex items-center gap-3 bg-primary/5 rounded-2xl p-4 border border-primary/10 max-w-sm cursor-pointer justify-between">
                  <div className="space-y-0.5">
                    <span className="text-xs font-extrabold text-gray-800 block">Vacant Soon Toggle</span>
                    <span className="text-[10px] text-gray-400 font-semibold block">Mark if becoming vacant in 1-2 days</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={watchVacant}
                    onChange={(e) => setValue('vacantSoon', e.target.checked)}
                    className="w-5 h-5 text-primary focus:ring-primary border-gray-300 accent-primary rounded"
                  />
                </label>
              </div>
            )}

            {/* Form actions */}
            <div className="flex gap-3 justify-between pt-4 border-t border-gray-50">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="border border-gray-200 hover:bg-gray-50 text-gray-600 rounded-xl font-bold px-5 py-2.5 text-xs transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div></div>
              )}

              {step < 5 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="bg-primary hover:bg-primary-dark text-white rounded-xl font-bold px-6 py-2.5 text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-primary/10 transition-colors cursor-pointer"
                >
                  <span>Next Step</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-accent hover:bg-accent-dark text-white rounded-xl font-bold px-6 py-3 text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Submit Listing</span>
                    </>
                  )}
                </button>
              )}
            </div>

          </form>
        </div>
      </main>
    </div>
  );
}
