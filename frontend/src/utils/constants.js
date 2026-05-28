export const NEPAL_DISTRICTS = [
  // Koshi Province
  "Bhojpur", "Dhankuta", "Ilam", "Jhapa", "Khotang", "Morang", "Okhaldhunga", 
  "Panchthar", "Sankhuwasabha", "Solukhumbu", "Sunsari", "Taplejung", "Terhathum", "Udayapur",
  // Madhesh Province
  "Bara", "Dhanusha", "Mahottari", "Parsa", "Rautahat", "Saptari", "Sarlahi", "Siraha",
  // Bagmati Province
  "Bhaktapur", "Chitwan", "Dhading", "Dolakha", "Kathmandu", "Kavrepalanchok", 
  "Lalitpur", "Makwanpur", "Nuwakot", "Ramechhap", "Rasuwa", "Sindhuli", "Sindhupalchok",
  // Gandaki Province
  "Baglung", "Gorkha", "Kaski", "Lamjung", "Manang", "Mustang", "Myagdi", 
  "Nawalpur (Nawalparasi East)", "Parbat", "Syangja", "Tanahu",
  // Lumbini Province
  "Arghakhanchi", "Banke", "Bardiya", "Dang", "Gulmi", "Kapilvastu", 
  "Parasi (Nawalparasi West)", "Palpa", "Pyuthan", "Rolpa", "Rukum (East)", "Rupandehi",
  // Karnali Province
  "Dailekh", "Dolpa", "Humla", "Jajarkot", "Jumla", "Kalikot", "Mugu", "Rukum (West)", "Salyan", "Surkhet",
  // Sudurpashchim Province
  "Achham", "Baitadi", "Bajhang", "Bajura", "Dadeldhura", "Darchula", "Doti", "Kailali", "Kanchanpur"
].sort();

export const PROPERTY_TYPES = [
  { id: "room", label: "Single Room" },
  { id: "flat", label: "Flat / Apartment" },
  { id: "house", label: "Entire House" }
];

export const AMENITIES_LIST = [
  { id: "wifi", label: "WiFi / Internet", icon: "Wifi" },
  { id: "water", label: "24/7 Water Supply", icon: "Droplet" },
  { id: "electricity", label: "Back-up Electricity", icon: "Zap" },
  { id: "parking", label: "Dedicated Parking", icon: "Car" },
  { id: "kitchen", label: "Kitchen Area", icon: "ChefHat" },
  { id: "laundry", label: "Washing Machine", icon: "Wind" },
  { id: "furnished", label: "Fully Furnished", icon: "Sofa" },
  { id: "pets", label: "Pet Friendly", icon: "PawPrint" }
];

export const COMPLAINT_CATEGORIES = [
  { id: "maintenance", label: "Maintenance & Repairs" },
  { id: "conduct", label: "Neighbor Conduct / Disturbance" },
  { id: "payment", label: "Payment Dispute" },
  { id: "other", label: "Other Issues" }
];

export const INSPECTION_SCOPES = [
  { id: "SHOWING", label: "Property Showing" },
  { id: "INSPECTION", label: "Move-in Inspection" },
  { id: "MAINTENANCE_CHECK", label: "Maintenance & Safety Check" }
];

export const STATUS_COLORS = {
  PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  CONFIRMED: "bg-green-100 text-green-800 border-green-200",
  APPROVED: "bg-green-100 text-green-800 border-green-200",
  REJECTED: "bg-red-100 text-red-800 border-red-200",
  DECLINED: "bg-red-100 text-red-800 border-red-200",
  FAILED: "bg-red-100 text-red-800 border-red-200",
  COMPLETED: "bg-gray-100 text-gray-800 border-gray-200",
  PAID: "bg-emerald-100 text-emerald-800 border-emerald-200",
  UNPAID: "bg-orange-100 text-orange-800 border-orange-200",
  SUBMITTED: "bg-blue-100 text-blue-800 border-blue-200",
  UNDER_REVIEW: "bg-purple-100 text-purple-800 border-purple-200",
  RESOLVED: "bg-green-100 text-green-800 border-green-200"
};
