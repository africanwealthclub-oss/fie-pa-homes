// Fie Pa Homes — SAMPLE DEMO data. Fictional agency; all listings, agents
// and prices are illustrative. Photos are real Pexels photos (verified 200).

export type ListingType = "House" | "Apartment" | "Townhouse" | "Land" | "Commercial";
export type ListingStatus = "sale" | "rent" | "shortstay";

export interface Agent {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  photo: string; // pexels id
  areas: string[];
}

export interface Listing {
  id: string;
  title: string;
  address: string;
  area: string;
  type: ListingType;
  status: ListingStatus;
  price: number; // GH₵ (sale) / per month (rent) / per night (short stay)
  beds: number;
  baths: number;
  sizeSqm: number;
  parking: number;
  furnished: boolean;
  featured?: boolean;
  photo: string; // pexels id
  gallery: string[]; // pexels ids
  agentId: string;
  lat: number; // approx. coordinates for the real OpenStreetMap embed
  lng: number;
  description: string;
  amenities: string[];
  listedDaysAgo: number;
}

export const pexels = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const AGENTS: Agent[] = [
  {
    id: "ama",
    name: "Ama Serwaa Mensah",
    role: "Senior Sales Consultant",
    phone: "+233 24 000 0001",
    email: "ama@fie-pa-homes.com",
    photo: "774909",
    areas: ["East Legon", "Adjiringanor"],
  },
  {
    id: "kwame",
    name: "Kwame Osei Boateng",
    role: "Head of Lettings",
    phone: "+233 24 000 0002",
    email: "kwame@fie-pa-homes.com",
    photo: "3785079",
    areas: ["Airport Residential", "Spintex"],
  },
  {
    id: "efua",
    name: "Efua Adjei",
    role: "Short Stay Specialist",
    phone: "+233 24 000 0003",
    email: "efua@fie-pa-homes.com",
    photo: "1130626",
    areas: ["Osu", "Tse Addo"],
  },
  {
    id: "yaw",
    name: "Yaw Owusu Danquah",
    role: "Land & Investment",
    phone: "+233 24 000 0004",
    email: "yaw@fie-pa-homes.com",
    photo: "1043471",
    areas: ["Dzorwulu", "East Legon Hills"],
  },
];

export const agentById = (id: string) =>
  AGENTS.find((a) => a.id === id) ?? AGENTS[0];

/** Honest per-agent count, computed from the actual listings — never hard-coded. */
export const agentListings = (agentId: string) =>
  LISTINGS.filter((l) => l.agentId === agentId).length;

export const LISTINGS: Listing[] = [
  {
    id: "east-legon-villa",
    title: "4-bed detached house with pool and boys' quarters",
    address: "No. 12 Pineapple Street, East Legon",
    area: "East Legon",
    type: "House",
    status: "sale",
    price: 4850000,
    beds: 4,
    baths: 5,
    sizeSqm: 520,
    parking: 2,
    furnished: true,
    featured: true,
    photo: "323780",
    gallery: ["323780", "1571460", "271624", "1643384"],
    agentId: "ama",
    lat: 5.6357,
    lng: -0.1689,
    description:
      "A light-filled family home on a quiet East Legon street, set behind a walled compound with a pool, mature garden and a separate boys' quarters. Open-plan living and dining, a fitted kitchen, and four en-suite bedrooms upstairs. Borehole water, 24-hour security and a standby generator.",
    amenities: [
      "Swimming pool",
      "Standby generator",
      "Borehole water",
      "Air conditioning",
      "Fitted kitchen",
      "24-hr security",
      "Walled compound",
      "Boys' quarters",
    ],
    listedDaysAgo: 4,
  },
  {
    id: "airport-apartment",
    title: "3-bed serviced apartment, Airport City views",
    address: "Liberation Road, Airport Residential",
    area: "Airport Residential",
    type: "Apartment",
    status: "rent",
    price: 12500,
    beds: 3,
    baths: 2,
    sizeSqm: 180,
    parking: 1,
    furnished: true,
    featured: true,
    photo: "323775",
    gallery: ["323775", "1571460", "1454806", "1643384"],
    agentId: "kwame",
    lat: 5.6037,
    lng: -0.1734,
    description:
      "Bright third-floor apartment two minutes from the airport, with a fitted kitchen, en-suite master bedroom and a balcony over the city. Serviced block with 24-hour security, a gym and a standby generator. Ideal for professionals and small families.",
    amenities: [
      "Fitted kitchen",
      "Air conditioning",
      "24-hr security",
      "Standby generator",
      "Gym access",
      "Balcony",
    ],
    listedDaysAgo: 2,
  },
  {
    id: "adjiringanor-house",
    title: "5-bed family house in a gated enclave",
    address: "Trasacco Phase 1, Adjiringanor",
    area: "Adjiringanor",
    type: "House",
    status: "sale",
    price: 6200000,
    beds: 5,
    baths: 6,
    sizeSqm: 640,
    parking: 3,
    furnished: false,
    featured: true,
    photo: "259600",
    gallery: ["259600", "1571460", "271624", "1454806"],
    agentId: "ama",
    lat: 5.652,
    lng: -0.144,
    description:
      "A solid five-bedroom house in a quiet gated enclave off the Adjiringanor road. Large living room with double-height ceiling, family room upstairs, five en-suite bedrooms and a staff quarters. Walled compound with parking for three cars.",
    amenities: [
      "Walled compound",
      "Staff quarters",
      "Borehole water",
      "Standby generator",
      "Air conditioning",
      "24-hr security",
    ],
    listedDaysAgo: 6,
  },
  {
    id: "osu-apartment",
    title: "2-bed apartment steps from Oxford Street",
    address: "Oxford Street, Osu",
    area: "Osu",
    type: "Apartment",
    status: "rent",
    price: 7800,
    beds: 2,
    baths: 2,
    sizeSqm: 120,
    parking: 1,
    furnished: true,
    photo: "1396132",
    gallery: ["1396132", "1571460", "1643384"],
    agentId: "efua",
    lat: 5.5557,
    lng: -0.1867,
    description:
      "A tidy two-bedroom apartment a short walk from Oxford Street's restaurants and shops. Open-plan kitchen and living area, two en-suite bedrooms and a small balcony. Water and security included in the service charge.",
    amenities: ["Fitted kitchen", "Air conditioning", "24-hr security", "Balcony", "Water included"],
    listedDaysAgo: 1,
  },
  {
    id: "spintex-townhouse",
    title: "3-bed townhouse, Spintex Road",
    address: "Spintex Road, Spintex",
    area: "Spintex",
    type: "Townhouse",
    status: "sale",
    price: 1950000,
    beds: 3,
    baths: 3,
    sizeSqm: 240,
    parking: 2,
    furnished: false,
    photo: "164558",
    gallery: ["164558", "1571460", "271624"],
    agentId: "kwame",
    lat: 5.636,
    lng: -0.099,
    description:
      "A well-built three-bedroom townhouse in a small gated community off Spintex Road. Ground floor living and kitchen with a guest washroom; three bedrooms upstairs, master en-suite. Good road access to Tema Motorway and Accra Mall.",
    amenities: ["Walled compound", "Borehole water", "Air conditioning", "24-hr security"],
    listedDaysAgo: 9,
  },
  {
    id: "dzorwulu-house",
    title: "4-bed house with garden, Dzorwulu",
    address: "Blohum Road, Dzorwulu",
    area: "Dzorwulu",
    type: "House",
    status: "rent",
    price: 15000,
    beds: 4,
    baths: 4,
    sizeSqm: 420,
    parking: 2,
    furnished: true,
    photo: "210617",
    gallery: ["210617", "1571460", "1454806"],
    agentId: "yaw",
    lat: 5.614,
    lng: -0.196,
    description:
      "A comfortable four-bedroom house on a leafy Dzorwulu street, with a large garden, fitted kitchen and a separate study. All bedrooms en-suite. Close to the Dzorwulu junction and the Achimota forest road.",
    amenities: ["Garden", "Fitted kitchen", "Air conditioning", "Borehole water", "24-hr security"],
    listedDaysAgo: 3,
  },
  {
    id: "tse-addo-shortstay",
    title: "2-bed apartment, Tse Addo — short stay",
    address: "Tse Addo, La",
    area: "Tse Addo",
    type: "Apartment",
    status: "shortstay",
    price: 650,
    beds: 2,
    baths: 2,
    sizeSqm: 110,
    parking: 1,
    furnished: true,
    photo: "1396122",
    gallery: ["1396122", "271624", "1643384"],
    agentId: "efua",
    lat: 5.576,
    lng: -0.143,
    description:
      "A clean, fully furnished two-bedroom apartment for short stays, with fast Wi-Fi, DStv, a fitted kitchen and daily cleaning on request. Five minutes to Labadi Beach and ten to the airport.",
    amenities: ["Wi-Fi", "DStv", "Fitted kitchen", "Air conditioning", "Daily cleaning on request"],
    listedDaysAgo: 1,
  },
  {
    id: "east-legon-hills-land",
    title: "Serviced residential plot, East Legon Hills",
    address: "East Legon Hills, Accra",
    area: "East Legon",
    type: "Land",
    status: "sale",
    price: 950000,
    beds: 0,
    baths: 0,
    sizeSqm: 1850,
    parking: 0,
    furnished: false,
    photo: "259280",
    gallery: ["259280", "440731"],
    agentId: "yaw",
    lat: 5.642,
    lng: -0.155,
    description:
      "A flat, well-drained residential plot in East Legon Hills with tarred road access, water and electricity at the boundary. Title documents available for your lawyer to verify before any payment.",
    amenities: ["Tarred road access", "Water at boundary", "Electricity at boundary", "Title documents available"],
    listedDaysAgo: 12,
  },
  {
    id: "east-legon-house",
    title: "3-bed house, East Legon",
    address: "Lagos Avenue, East Legon",
    area: "East Legon",
    type: "House",
    status: "sale",
    price: 3400000,
    beds: 3,
    baths: 4,
    sizeSqm: 380,
    parking: 2,
    furnished: false,
    photo: "186077",
    gallery: ["186077", "1571460", "271624"],
    agentId: "ama",
    lat: 5.63,
    lng: -0.175,
    description:
      "A neat three-bedroom house on Lagos Avenue with a large living room, fitted kitchen and a walled compound. All bedrooms en-suite. A solid buy for a family or for rental income.",
    amenities: ["Walled compound", "Fitted kitchen", "Borehole water", "Air conditioning"],
    listedDaysAgo: 7,
  },
  {
    id: "osu-cottage",
    title: "1-bed cottage, Osu — short stay",
    address: "Osu, Accra",
    area: "Osu",
    type: "Apartment",
    status: "shortstay",
    price: 480,
    beds: 1,
    baths: 1,
    sizeSqm: 65,
    parking: 0,
    furnished: true,
    photo: "2102587",
    gallery: ["2102587", "1454806", "1643384"],
    agentId: "efua",
    lat: 5.557,
    lng: -0.183,
    description:
      "A cosy one-bedroom cottage for short stays, fully furnished with Wi-Fi, air conditioning and a small kitchen. Quiet side street, two minutes' walk to Oxford Street.",
    amenities: ["Wi-Fi", "Air conditioning", "Fitted kitchen", "Daily cleaning on request"],
    listedDaysAgo: 2,
  },
  {
    id: "adjiringanor-land",
    title: "Residential plot, Adjiringanor",
    address: "Adjiringanor, Accra",
    area: "Adjiringanor",
    type: "Land",
    status: "sale",
    price: 620000,
    beds: 0,
    baths: 0,
    sizeSqm: 1200,
    parking: 0,
    furnished: false,
    photo: "440731",
    gallery: ["440731", "259280"],
    agentId: "yaw",
    lat: 5.648,
    lng: -0.15,
    description:
      "A level residential plot in Adjiringanor with road access and documents ready for verification. Suitable for a family home or a small apartment block, subject to planning.",
    amenities: ["Road access", "Title documents available", "Level ground"],
    listedDaysAgo: 15,
  },
  {
    id: "airport-house",
    title: "4-bed house, Airport Residential",
    address: "Nortei Ababio Street, Airport Residential",
    area: "Airport Residential",
    type: "House",
    status: "rent",
    price: 18000,
    beds: 4,
    baths: 5,
    sizeSqm: 460,
    parking: 2,
    furnished: true,
    photo: "323773",
    gallery: ["323773", "1571460", "271624"],
    agentId: "kwame",
    lat: 5.606,
    lng: -0.178,
    description:
      "An executive four-bedroom house in Airport Residential with a pool, fitted kitchen and a large living area. Quiet street, 24-hour security, close to the airport and the diplomatic quarter.",
    amenities: ["Swimming pool", "Fitted kitchen", "Air conditioning", "24-hr security", "Borehole water"],
    listedDaysAgo: 5,
  },
];

export const listingById = (id: string) => LISTINGS.find((l) => l.id === id);

/** Area pills with honest counts, computed from the actual listings. */
const AREA_ORDER = [
  "East Legon",
  "Airport Residential",
  "Osu",
  "Dzorwulu",
  "Spintex",
  "Adjiringanor",
  "Tse Addo",
];

export const AREAS = AREA_ORDER.map((name) => ({
  name,
  count: LISTINGS.filter((l) => l.area === name).length,
})).filter((a) => a.count > 0);

/** Every listing in this demo is in Accra (Greater Accra) — no other regions. */
export const REGIONS = [{ name: "Greater Accra", count: LISTINGS.length }];

export const formatGHS = (n: number) =>
  "GH₵ " + n.toLocaleString("en-GH", { maximumFractionDigits: 0 });

export const priceLabel = (l: Listing) => {
  if (l.status === "rent") return `${formatGHS(l.price)} / month`;
  if (l.status === "shortstay") return `${formatGHS(l.price)} / night`;
  return formatGHS(l.price);
};

export const statusLabel = (l: Listing) =>
  l.status === "sale" ? "For Sale" : l.status === "rent" ? "For Rent" : "Short Stay";

export const GUIDE_ARTICLES = [
  {
    slug: "buying-in-ghana",
    title: "Buying property in Ghana, step by step",
    read: "6 min read",
    excerpt:
      "From the first viewing to the Lands Commission search — the order that keeps your money safe.",
    body: [
      "Start with a budget in cedis, not dollars. Prices move with the exchange rate, so agree the currency in writing before you offer.",
      "View the property in person or by live video with your own agent. Photos hide damp, road noise and bad neighbours.",
      "Before any deposit, your lawyer should run a search at the Lands Commission and check the indenture, site plan and any family or stool history.",
      "Pay in stages against documents, never in full up front — and always through a bank, so there is a paper trail.",
      "Budget 5–10% on top of the price for legal fees, stamp duty and registration.",
    ],
  },
  {
    slug: "renting-in-accra",
    title: "Renting in Accra: what to check before you pay",
    read: "4 min read",
    excerpt:
      "Water pressure, generator hours and the real service charge — the checks that save a bad year.",
    body: [
      "Ask who pays for water and electricity, and whether the meter is shared. Shared meters cause most tenant disputes.",
      "Check the generator: how many hours it runs, and whether fuel is in the service charge.",
      "Visit at night once. Noise, security and water pressure all change after dark.",
      "Get the tenancy in writing, with the advance rent, service charge and notice period stated.",
      "Never pay a full year's advance to an agent you have not met at the property.",
    ],
  },
  {
    slug: "land-title-checks",
    title: "Land title checks before you pay a pesewa",
    read: "5 min read",
    excerpt:
      "Litigation-free means verified, not promised. The three documents that matter.",
    body: [
      "Ask for the indenture, the site plan and the Lands Commission search — in that order.",
      "Match the site plan to the ground. Walk the boundaries with a licensed surveyor.",
      "Check for litigation at the Land Court and ask the local traditional authority about stool history.",
      "If the seller cannot produce a search, walk away. A genuine seller has nothing to hide.",
      "Pay a deposit only after your lawyer confirms the title, and keep the balance until registration is complete.",
    ],
  },
];
