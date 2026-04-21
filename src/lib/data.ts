export const site = {
  name: "Example Mountain Rentals",
  tagline: "Luxury cabin rentals in the NC High Country.",
  phone: "(828) 555-7829",
  phoneHref: "tel:+18285557829",
  email: "hello@examplemountainrentals.com",
  address: "123 Mountain View Drive, Banner Elk, NC 28604",
  hours: "Mon–Sat 8am–8pm · Sun 9am–5pm",
};

export const heroImage =
  "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=2000&q=85&auto=format&fit=crop";

export const cabinsHeroImage =
  "https://images.unsplash.com/photo-1518733057094-95b53143d2a7?w=2000&q=85&auto=format&fit=crop";

export const ctaBackgroundImage =
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=2000&q=85&auto=format&fit=crop";

export const contactHeroImage =
  "https://images.unsplash.com/photo-1511497584788-876760111969?w=2000&q=85&auto=format&fit=crop";

export type Amenity = {
  label: string;
  icon:
    | "Flame"
    | "Waves"
    | "Mountain"
    | "Dog"
    | "Gamepad2"
    | "TreePine"
    | "Utensils"
    | "Campfire"
    | "Snowflake"
    | "HomeIcon"
    | "Sparkles"
    | "Moon";
};

export type Property = {
  id: string;
  name: string;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sleeps: number;
  priceFrom: number;
  image: string;
  description: string;
  amenities: Amenity[];
};

export const properties: Property[] = [
  {
    id: "ridge-grandfather",
    name: "The Ridge at Grandfather",
    location: "Banner Elk",
    bedrooms: 4,
    bathrooms: 3,
    sleeps: 10,
    priceFrom: 385,
    image:
      "https://images.unsplash.com/photo-1586375761292-16a0c9be6c22?w=1600&q=85&auto=format&fit=crop",
    description:
      "Perched on a private ridge with unobstructed views of Grandfather Mountain. Floor-to-ceiling windows, a wraparound deck, and a hot tub you'll never want to leave.",
    amenities: [
      { label: "Mountain View", icon: "Mountain" },
      { label: "Hot Tub", icon: "Waves" },
      { label: "Fireplace", icon: "Flame" },
      { label: "Game Room", icon: "Gamepad2" },
      { label: "Pet Friendly", icon: "Dog" },
    ],
  },
  {
    id: "creekside-aframe",
    name: "Creekside A-Frame",
    location: "Valle Crucis",
    bedrooms: 2,
    bathrooms: 1,
    sleeps: 4,
    priceFrom: 195,
    image:
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1600&q=85&auto=format&fit=crop",
    description:
      "A charming A-frame tucked alongside a mountain creek. Fall asleep to the sound of running water and wake up to mist rising through the trees.",
    amenities: [
      { label: "Creek Access", icon: "Waves" },
      { label: "Fireplace", icon: "Flame" },
      { label: "Hiking Trails", icon: "TreePine" },
      { label: "Cozy Interior", icon: "HomeIcon" },
    ],
  },
  {
    id: "sunset-peak-lodge",
    name: "Sunset Peak Lodge",
    location: "Blowing Rock",
    bedrooms: 5,
    bathrooms: 4,
    sleeps: 14,
    priceFrom: 525,
    image:
      "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?w=1600&q=85&auto=format&fit=crop",
    description:
      "Our flagship property. A full luxury lodge with panoramic sunset views, a professional kitchen, and enough space for the whole family.",
    amenities: [
      { label: "Mountain View", icon: "Mountain" },
      { label: "Hot Tub", icon: "Waves" },
      { label: "Game Room", icon: "Gamepad2" },
      { label: "Chef's Kitchen", icon: "Utensils" },
      { label: "Fire Pit", icon: "Campfire" },
    ],
  },
  {
    id: "hemlock-hideaway",
    name: "The Hemlock Hideaway",
    location: "Boone",
    bedrooms: 1,
    bathrooms: 1,
    sleeps: 2,
    priceFrom: 145,
    image:
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1600&q=85&auto=format&fit=crop",
    description:
      "A romantic retreat hidden in a hemlock grove just 10 minutes from downtown Boone. Perfect for couples looking to disconnect.",
    amenities: [
      { label: "Hot Tub", icon: "Waves" },
      { label: "Pet Friendly", icon: "Dog" },
      { label: "Secluded", icon: "TreePine" },
      { label: "Fire Pit", icon: "Campfire" },
    ],
  },
  {
    id: "appalachian-farmhouse",
    name: "Appalachian Farmhouse",
    location: "West Jefferson",
    bedrooms: 3,
    bathrooms: 2,
    sleeps: 8,
    priceFrom: 275,
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=85&auto=format&fit=crop",
    description:
      "A restored 1920s farmhouse on 12 acres with views of Mount Jefferson. Modern comforts, vintage character.",
    amenities: [
      { label: "Mountain View", icon: "Mountain" },
      { label: "Wraparound Porch", icon: "HomeIcon" },
      { label: "Fire Pit", icon: "Campfire" },
      { label: "Farm Setting", icon: "TreePine" },
    ],
  },
  {
    id: "beech-summit-chalet",
    name: "Beech Summit Chalet",
    location: "Beech Mountain",
    bedrooms: 3,
    bathrooms: 2,
    sleeps: 6,
    priceFrom: 310,
    image:
      "https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=1600&q=85&auto=format&fit=crop",
    description:
      "Steps from the slopes at Beech Mountain Resort. Ski all day, soak in the hot tub all evening.",
    amenities: [
      { label: "Ski-In Access", icon: "Snowflake" },
      { label: "Hot Tub", icon: "Waves" },
      { label: "Game Room", icon: "Gamepad2" },
      { label: "Fireplace", icon: "Flame" },
    ],
  },
];

export const experiences = [
  {
    title: "World-Class Skiing",
    image:
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=1200&q=85&auto=format&fit=crop",
  },
  {
    title: "200+ Miles of Trails",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85&auto=format&fit=crop",
  },
  {
    title: "Craft Breweries",
    image:
      "https://images.unsplash.com/photo-1559526642-c3f001ea68ee?w=1200&q=85&auto=format&fit=crop",
  },
  {
    title: "Blue Ridge Parkway",
    image:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=85&auto=format&fit=crop",
  },
  {
    title: "Fall in the Mountains",
    image:
      "https://images.unsplash.com/photo-1507041957456-9c397ce39c97?w=1200&q=85&auto=format&fit=crop",
  },
];

export const reviews = [
  {
    quote:
      "The views from The Ridge were absolutely breathtaking. We watched the sunset every night from the hot tub. Already rebooked for fall.",
    name: "Sarah M.",
    location: "Charlotte, NC",
    date: "Oct 2025",
    property: "The Ridge at Grandfather",
  },
  {
    quote:
      "Third year booking with Example Mountain Rentals. The personal service is why we'll never go back to Airbnb.",
    name: "David & Laura R.",
    location: "Raleigh, NC",
    date: "Dec 2025",
    property: "Sunset Peak Lodge",
  },
  {
    quote:
      "Creekside A-Frame was the highlight of our trip. The kids loved the game room and we loved the peace and quiet. Can't wait to come back.",
    name: "The Martinez Family",
    location: "Atlanta, GA",
    date: "Mar 2026",
    property: "Creekside A-Frame",
  },
];
