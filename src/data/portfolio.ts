import birthdayReel from "../assets/yoshnareel.mp4";

export type WorkCategory = "brand" | "social" | "events";

type ProjectMedia =
  | { type: "website" | "photo"; src: string; alt: string; fallbackSrc?: string }
  | { type: "reel"; src: string; poster: string };

export type PortfolioProject = {
  id: string;
  name: string;
  industry: string;
  categories: WorkCategory[];
  services: string[];
  media?: ProjectMedia;
  website?: string;
};

const assets = "/images/portfolio";

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "xpressnurse",
    name: "Xpressnurse",
    industry: "Healthcare",
    categories: ["brand"],
    services: ["Logo design", "Brand identity", "Website", "Offline marketing design"],
    media: { type: "website", src: `${assets}/xpressnurse-preview.png`, alt: "Xpressnurse homepage design" },
    website: "https://xpressnurse.in",
  },
  {
    id: "sree-meenakshi",
    name: "Sree Meenakshi Fabricators",
    industry: "Fabrication",
    categories: ["brand"],
    services: ["Logo design", "Brand identity", "Website"],
    media: { type: "website", src: `${assets}/sree-meenakshi-preview.png`, alt: "Sree Meenakshi Fabricators homepage design" },
    website: "https://sree-menakshi-fabrications.vercel.app/",
  },
  {
    id: "bhoomera-realty",
    name: "Bhoomera Realty",
    industry: "Real estate",
    categories: ["brand", "social"],
    services: ["Rebranding", "Logo design", "Website", "Social media marketing"],
    media: { type: "website", src: `${assets}/bhoomera-preview.png`, alt: "Bhoomera Realty homepage design" },
    website: "https://bhoomerarealty.com",
  },
  {
    id: "real-view-properties",
    name: "Real View Properties",
    industry: "Real estate",
    categories: ["social"],
    services: ["Social media marketing", "Property reel"],
    media: { type: "reel", src: `${assets}/real-view-reel.mp4`, poster: `${assets}/real-view-poster.webp` },
  },
  {
    id: "soulful-spark-fashion",
    name: "Soulful Spark Fashion",
    industry: "Fashion",
    categories: ["social"],
    services: ["Fashion reel", "Social media content"],
    media: { type: "reel", src: `${assets}/soulful-spark-fashion-reel.mp4`, poster: `${assets}/soulful-spark-fashion-poster.webp` },
  },
  {
    id: "birthday-celebration",
    name: "Birthday celebration",
    industry: "Private celebration",
    categories: ["events"],
    services: ["Full event management", "Décor", "Catering", "Event shoot"],
    media: { type: "reel", src: birthdayReel, poster: `${assets}/birthday-poster.webp` },
  },
  {
    id: "baby-shower",
    name: "Baby shower",
    industry: "Private celebration",
    categories: ["events"],
    services: ["Event décor", "Celebration planning"],
    media: {
      type: "photo",
      src: "https://lh3.googleusercontent.com/d/1Sg_mdPuSguD5JAuR6fb-x5Ak9es5wsEE=w1600",
      fallbackSrc: "https://drive.google.com/uc?export=view&id=1Sg_mdPuSguD5JAuR6fb-x5Ak9es5wsEE",
      alt: "Baby shower celebration décor",
    },
  },
  {
    id: "lagnapathrika",
    name: "Lagnapathrika",
    industry: "Wedding tradition",
    categories: ["events"],
    services: ["Invitation reel"],
  },
  {
    id: "annaprasanna",
    name: "Annaprasanna",
    industry: "Family ceremony",
    categories: ["events"],
    services: ["Ceremony photography"],
    media: {
      type: "photo",
      src: "https://lh3.googleusercontent.com/d/1GcZ0StRcdE3cfxg__2QvlatguL5_don2=w1600",
      fallbackSrc: "https://drive.google.com/uc?export=view&id=1GcZ0StRcdE3cfxg__2QvlatguL5_don2",
      alt: "Annaprasanna ceremony",
    },
  },
];
