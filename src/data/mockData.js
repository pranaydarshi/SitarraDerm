// Mock data for Sitarra Dermatology — real client data, demo only (no backend).

export const googleReviews = [
  {
    id: "gr1",
    name: "Srinivas R.",
    rating: 5,
    date: "2 weeks ago",
    text: "Dr. Harish Gupta is a very friendly doctor. He listened to my hair fall problem patiently and suggested the best treatment. Highly recommended skin and hair clinic in Chikkadpally!",
    avatar: "S",
    avatarColor: "#4285F4",
  },
  {
    id: "gr2",
    name: "Divya M.",
    rating: 5,
    date: "1 month ago",
    text: "Excellent experience. Went for acne scar treatment, and the results are visible within weeks. The clinic is clean and the staff is very polite.",
    avatar: "D",
    avatarColor: "#34A853",
  },
  {
    id: "gr3",
    name: "Ravi K.",
    rating: 5,
    date: "3 weeks ago",
    text: "Best dermatologist near RTC Cross Roads. He prescribes limited, effective medicines without unnecessary costs.",
    avatar: "R",
    avatarColor: "#EA4335",
  },
  {
    id: "gr4",
    name: "Priya A.",
    rating: 5,
    date: "1 month ago",
    text: "Very good doctor. Treated my chronic eczema condition that wasn't responding to other treatments. Very knowledgeable and calm demeanor. Clinic is conveniently located near Pista House.",
    avatar: "P",
    avatarColor: "#FBBC05",
  },
  {
    id: "gr5",
    name: "Mohammed A.",
    rating: 5,
    date: "2 months ago",
    text: "Visited for laser hair removal sessions. Very professional approach and the results are satisfactory. The evening slots (7 PM) are very convenient for working professionals.",
    avatar: "M",
    avatarColor: "#4285F4",
  },
];

export const services = [
  {
    id: "acne",
    name: "Advanced Acne & Clear Skin Solutions",
    tag: "Clarity",
    blurb:
      "Comprehensive acne management, scar revision, hyper-pigmentation correction, and skin tag & wart removal — science-backed protocols for visibly clearer skin.",
    subItems: ["Acne & Scar Management", "Hyper-Pigmentation", "Skin Tags & Wart Removal"],
    duration: "30–60 min",
    image:
      "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hair",
    name: "Hair Restoration & Trichology",
    tag: "Renew",
    blurb:
      "Expert trichology services covering hair loss treatments, anti-dandruff scalp therapy, and advanced laser hair therapy — restoring density and scalp health.",
    subItems: ["Hair Loss Treatments", "Anti-Dandruff & Scalp Care", "Laser Hair Therapy"],
    duration: "45–90 min",
    image:
      "https://images.unsplash.com/photo-1728727217834-b190862837a3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwzfHx3b21hbiUyMHNraW4lMjBjYXJlJTIwc29vdGhpbmclMjBuYXR1cmFsfGVufDB8fHx8MTc4MzIyNTg2Mnww&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "laser",
    name: "Laser & Anti-Aging Treatments",
    tag: "Radiance",
    blurb:
      "State-of-the-art laser hair removal and skin glow therapies designed to reveal youthful, luminous skin — precision technology, gentle results.",
    subItems: ["Laser Hair Removal", "Skin Glow Therapies"],
    duration: "30–75 min",
    image:
      "https://images.unsplash.com/photo-1713085085470-fba013d67e65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzV8MHwxfHNlYXJjaHwxfHxkZXJtYXRvbG9naXN0JTIwZG9jdG9yJTIwY2xpbmljfGVufDB8fHx8MTc4MzIyNTg3M3ww&ixlib=rb-4.1.0&q=85",
  },
  {
    id: "general",
    name: "General Medical Dermatology",
    tag: "Care",
    blurb:
      "Diagnosis and management of chronic skin conditions including eczema and psoriasis, plus thorough allergy and rash evaluation — compassionate medical dermatology.",
    subItems: ["Chronic Skin Conditions (Eczema / Psoriasis)", "Allergy & Rash Diagnosis"],
    duration: "20–45 min",
    image:
      "https://images.unsplash.com/photo-1670201203208-055d6d79db4a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHx3b21hbiUyMHNraW4lMjBjYXJlJTIwc29vdGhpbmclMjBuYXR1cmFsfGVufDB8fHx8MTc4MzIyNTg2Mnww&ixlib=rb-4.1.0&q=85",
  },
];

// Single doctor clinic — Dr. A. Ganga Harish Gupta
export const doctors = [
  {
    id: "dr-gupta",
    name: "Dr. A. Ganga Harish Gupta",
    role: "MBBS, DDVL",
    yrs: 10,
    focus: "Clinical Dermatology, Trichology, Aesthetic Medicine",
    avatar:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80",
  },
];

export const testimonials = [
  {
    id: "t1",
    name: "Priya S.",
    location: "Hyderabad",
    rating: 5,
    quote:
      "Dr. Gupta's treatment for my acne scars was life-changing. After years of struggling, I finally see clear, confident skin. The clinic is warm and professional.",
    treatment: "Acne & Scar Management",
    before:
      "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t2",
    name: "Ravi K.",
    location: "Secunderabad",
    rating: 5,
    quote:
      "I visited for hair loss and the results from the trichology treatment have been outstanding. Dr. Gupta listens carefully and explains every step clearly.",
    treatment: "Hair Loss Treatment · Trichology",
    before:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "t3",
    name: "Sneha M.",
    location: "Chikkadpally",
    rating: 5,
    quote:
      "The laser hair removal sessions were comfortable and effective. The staff is caring and the clinic near Pista House is very convenient to reach.",
    treatment: "Laser Hair Removal",
    before:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80",
    after:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
  },
];

// Clinic hours: Morning 11:00 AM – 2:00 PM, Evening 7:00 PM – 8:30 PM, Mon – Sat
export const timeSlots = [
  // Morning session
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM",
  // Evening session
  "07:00 PM", "07:30 PM", "08:00 PM", "08:30 PM",
];

export const consultationCategories = [
  { id: "skin", label: "Skin Consultation", icon: "✦" },
  { id: "hair", label: "Hair & Trichology", icon: "◆" },
  { id: "laser", label: "Laser Treatments", icon: "◈" },
  { id: "general", label: "General Dermatology", icon: "◉" },
];

export const upcomingAppointments = [
  {
    id: "a1",
    service: "Acne & Scar Management",
    doctor: "Dr. A. Ganga Harish Gupta",
    date: "Sat, 12 Jul",
    time: "11:30 AM",
  },
  {
    id: "a2",
    service: "Hair Loss Treatment",
    doctor: "Dr. A. Ganga Harish Gupta",
    date: "Tue, 22 Jul",
    time: "07:30 PM",
  },
];

export const treatmentHistory = [
  { id: "h1", name: "Laser Hair Removal · Session 2", date: "14 Jun 2026", note: "Good tolerance, minimal redness." },
  { id: "h2", name: "Acne & Scar Management", date: "28 May 2026", note: "Peel applied, significant improvement." },
  { id: "h3", name: "Scalp Treatment · Anti-Dandruff", date: "10 May 2026", note: "Mesotherapy administered." },
  { id: "h4", name: "Hyper-Pigmentation Treatment", date: "22 Apr 2026", note: "Depigmentation protocol started." },
];

export const skincareRoutine = {
  morning: [
    { step: "Cleanser", product: "Gentle Foaming Face Wash" },
    { step: "Serum", product: "Niacinamide 10% Serum" },
    { step: "Moisturiser", product: "Lightweight Oil-Free Gel Cream" },
    { step: "SPF", product: "Broad Spectrum SPF 50 PA+++" },
  ],
  evening: [
    { step: "Cleanser", product: "Micellar Cleansing Water" },
    { step: "Active", product: "Retinol 0.025% Cream (3× week)" },
    { step: "Moisturiser", product: "Ceramide Repair Night Cream" },
  ],
  prescriptions: [
    { name: "Tretinoin 0.025% cream", dose: "Pea-sized amount, 3 nights/week" },
    { name: "Azelaic Acid 15% gel", dose: "AM, thin layer on affected areas" },
  ],
};

export const hero = {
  image:
    "https://images.unsplash.com/photo-1759262151080-e05ba1c6294f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBza2luY2FyZSUyMGNsaW5pYyUyMGludGVyaW9yfGVufDB8fHx8MTc4MzIyNTg2MXww&ixlib=rb-4.1.0&q=85",
};

export const clinic = {
  name: "Sitarra",
  tagline: "Dermatology & Trichology",
  consultationFee: 500,
  hours: [
    { day: "Monday – Saturday", time: "10:30 AM – 8:30 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  sessionHours: "Morning: 11:00 AM – 2:00 PM  |  Evening: 7:00 PM – 8:30 PM",
  address: "1-1-191, Siri Laxmi Arcade, Shop No. 2, Near More Supermarket Lane, Opposite Pista House, Chikkadpally, Hyderabad, Telangana 500020.",
  phone: "+91 84668 81581",
  email: "sitarradermatology@gmail.com",
  mapLink: "https://maps.google.com/?q=Siri+Laxmi+Arcade+Chikkadpally+Hyderabad",
};
