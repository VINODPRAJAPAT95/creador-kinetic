// Central content file — swap copy, numbers and image URLs here without touching components.

export const BRAND = {
  name: "KINETIC HYUNDAI",
  fullName: "Kinetic Hyundai Elevator & Movement Technologies Ltd.",
  tagline: "Engineering the way you rise.",
};

export const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Company", to: "/about#company" },
  { label: "Team", to: "/about#team" },
  { label: "Vision & Mission", to: "/about#vision" },
  { label: "Services", to: "/services" },
  {
    label: "Installations",
    to: "/installations",
    children: [
      { label: "Hyundai Elevators, Escalators & Travelators", to: "/installations/hyundai-elevators" },
      { label: "K-Park Car Parking Systems from Kinetic", to: "/installations/kpark-car-parking" },
    ],
  },
  { label: "Our Work", to: "/work" },
  { label: "Product", to: "/Product" },
  { label: "Why Choose Us", to: "/#why-choose-us" },
  { label: "Contact", to: "/contact" },
];

export const HERO_SLIDES = [
  {
    id: "01",
    label: "Elevator In Motion",
    video: "https://www.pexels.com/download/video/35274695/",
    poster: "https://images.pexels.com/videos/5080921/-5080921.jpeg?auto=compress&cs=tinysrgb&h=627&fit=crop&w=1200",
  },

];

export const SERVICES = [
  {
    id: "01",
    title: "Elevator Installation",
    description:
      "End-to-end installation engineered for high-rises, residences and commercial towers — from shaft survey to final certification.",
    image: "https://www.elevatorvip.com/wp-content/uploads/2018/05/Dimensions_Parameter_for_Elevator_Installation_Preparation_and_Installation.jpg",
  },
  {
    id: "02",
    title: "Modernization",
    description:
      "Retrofit ageing systems with modern drives, cabins and controls — without disrupting the building's daily operations.",
    image: "https://static.independent.co.uk/s3fs-public/thumbnails/image/2016/03/12/19/41-london-escalator-get.jpg",
  },
  {
    id: "03",
    title: "Maintenance & AMC",
    description:
      "24×7 monitored maintenance contracts built around predictive diagnostics, keeping every car running at full precision.",
    image: "https://www.sigmaelevators.in/wp-content/uploads/2024/10/elevator-amc.jpg",
  },
];

export const ABOUT_STATS = [
  { value: 15, suffix: "+", label: "Years of Engineering Experience" },
  { value: 1200, suffix: "+", label: "Elevators Installed" },
  { value: 98, suffix: "%", label: "On-Time Project Delivery" },
];

export const ABOUT_FEATURES = [
  "In-house structural, electrical & controls engineering — no third-party subcontracting on core systems",
  "IS/EN 81 compliant design with full safety certification on every installation",
  "24x7 AMC & breakdown response across residential, commercial and high-rise projects",
  "Custom cabin design — glass panoramic, MRL, hydraulic and machine-room elevators",
  "Predictive maintenance monitoring to cut downtime before it happens",
];

export const ELEVATOR_TYPES = [
  {
    id: "01",
    title: "Passenger Elevator",
    description:
      "Smooth, silent vertical transport engineered for high-traffic commercial and residential towers.",
    capacity: "6 – 26 Persons",
    image: "https://picsum.photos/seed/vertika-type-passenger/1400/1000",
  },
  {
    id: "02",
    title: "Home Elevator",
    description:
      "Compact, whisper-quiet lifts designed to sit naturally within the architecture of a private residence.",
    capacity: "2 – 4 Persons",
    image: "https://picsum.photos/seed/vertika-type-home/1400/1000",
  },
  {
    id: "03",
    title: "Freight Elevator",
    description:
      "Heavy-duty platforms engineered for warehouses, hospitals and industrial facilities.",
    capacity: "Up to 5,000 kg",
    image: "https://picsum.photos/seed/vertika-type-freight/1400/1000",
  },
];

export const PRESENCE_STATS = [
  { value: 15, suffix: "+", label: "Metro Cities Covered" },
  { value: 1200, suffix: "+", label: "Elevators in Service" },
  { value: 40, suffix: "+", label: "On-Ground Service Engineers" },
];

export const PRESENCE_CITIES = [
  { name: "Delhi NCR", x: 46, y: 22 },
  { name: "Mumbai", x: 22, y: 52 },
  { name: "Pune", x: 26, y: 58 },
  { name: "Bengaluru", x: 34, y: 78 },
  { name: "Hyderabad", x: 42, y: 66 },
  { name: "Chennai", x: 44, y: 82 },
  { name: "Kolkata", x: 68, y: 46 },
];

export const PROJECTS = [
  {
    id: "01",
    name: "Ansal Plaza",
    location: "Greater Noida",
    category: "Shopping Mall",
  },
  {
    id: "02",
    name: "L&T Phoenix",
    location: "Hyderabad",
    category: "Technology Park",
  },
  {
    id: "03",
    name: "Lido Cinema",
    location: "Bangalore",
    category: "Cinema Hall",
  },
  {
    id: "04",
    name: "Kokilaben Ambani Hospital",
    location: "Mumbai, Maharashtra",
    category: "Healthcare",
  },
  {
    id: "05",
    name: "Ansal Plaza",
    location: "Ludhiana, Punjab",
    category: "Shopping Mall",
  },
  {
    id: "06",
    name: "Oamxe Plaza",
    location: "Delhi",
    category: "Industrial",
  },
];

export const WHY_CHOOSE_US = [
  { title: "Certified Engineers", description: "Every technician is factory-certified and continuously re-trained on the latest lift systems." },
  { title: "Premium Quality", description: "Components sourced and tested to international EN 81 / IS 14665 safety standards." },
  { title: "24×7 Support", description: "A monitored response desk that reaches your site within the hour, any hour." },
  { title: "Safety Standards", description: "Independent third-party audits on every installation before handover." },
  { title: "Fast Installation", description: "Structured project timelines that keep your building's schedule on track." },
  { title: "Modern Technology", description: "IoT-enabled diagnostics that predict issues before they become breakdowns." },
];

export const TESTIMONIALS = [
  {
    name: "Aditya Rao",
    company: "Skyline Developers",
    rating: 5,
    review:
      "VERTIKA's team handled our 32-storey installation with a level of precision we hadn't seen from any other contractor. Zero delays, zero surprises.",
    image: "https://picsum.photos/seed/vertika-client-1/200/200",
  },
  {
    name: "Meera Iyer",
    company: "Orion Business Park",
    rating: 5,
    review:
      "The modernization of our four ageing lifts was completed while the building stayed fully operational. Genuinely impressive coordination.",
    image: "https://picsum.photos/seed/vertika-client-2/200/200",
  },
  {
    name: "Karan Mehta",
    company: "Aster Villas",
    rating: 5,
    review:
      "From the first site visit to the final certification, everything felt engineered — not just installed. Our home elevator is silent and flawless.",
    image: "https://picsum.photos/seed/vertika-client-3/200/200",
  },
];

// ---- Head office & primary contact details ----
export const CONTACT_INFO = {
  companyName: "KINETIC HYUNDAI ELEVATOR & MOVEMENT TECHNOLOGIES LTD.",
  headOfficeLabel: "Pune – Head Office",
  address: "G-92, D-III Block, MIDC, Chinchwad, Pune - 411 019, Maharashtra, INDIA",
  phone: "+91 7066 660647",
  tollFree: "1800 2330 300",
  inquiryPhone: "+91 20 64108986 / 87",
  email: "info@kinetic-hyundai.com",
  whatsapp: "https://wa.me/917066660647",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60361.98!2d73.766!3d18.629!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDM3JzQ0LjQiTiA3M8KwNDUnNTcuNiJF!5e0!3m2!1sen!2sin!4v1700000000000",
};

// ---- Regional / Area Offices ----
export const REGIONAL_OFFICES = [
  { city: "Bengaluru", phone: "+91 80 42067258" },
  { city: "Chandigarh", phone: "+91 99113 56436" },
  { city: "Chennai", phone: "+91 83100 25483" },
  { city: "Delhi", phone: "+91 11 41038044" },
  { city: "Gurgaon", phone: "+91 124 4816708" },
  { city: "Hyderabad", phone: "+91 88284 95388" },
  { city: "Jaipur", phone: "+91 99113 56436" },
  { city: "Kolkata", phone: "+91 98753 53190" },
  { city: "Mumbai", phone: "+91 22 29200525" },
];

// ---- Other Serviced Locations (no dedicated office, but actively serviced) ----
export const SERVICED_LOCATIONS = [
  "Agra",
  "Ahmedabad",
  "Ahmednagar",
  "Almora",
  "Amritsar",
  "Aurangabad",
  "Cochin",
  "Faridabad",
  "Goa",
  "Greater NOIDA",
  "Indore",
  "Jalgaon",
  "Jallandhar",
  "Jamnagar",
  "Jodhpur",
  "Ludhiana",
  "Meerut",
  "Mohali",
  "Mysore",
  "Nagpur",
  "NOIDA",
  "Panchkula",
  "Panipat",
  "Pantnagar",
  "Sonepat",
  "Thirupathi",
  "Zirakpur",
];