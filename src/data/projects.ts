/**
 * Projects.
 * Project names and photographs are taken from the official SpaceMS Projects page
 * (https://www.spacems.com/projects/). Locations are only shown where the official site states them.
 * "Illustrative" inspiration images are licensed stock photography and are labelled on the site.
 */

export type ProjectType = "Corporate Offices" | "Workstations" | "Executive Cabins" | "Conference Rooms" | "Collaborative Spaces";

export type ProjectPhoto = {
  src: string;
  alt: string;
  type: ProjectType;
};

export type Project = {
  slug: string;
  name: string;
  location?: string;
  note?: string;
  officialUrl: string;
  photos: ProjectPhoto[];
};

const p = (file: string) => `/assets/projects/${file}`;

export const projects: Project[] = [
  {
    slug: "nutanix",
    name: "Nutanix",
    officialUrl: "https://www.spacems.com/project/nutanix/",
    photos: [
      { src: p("nutanix-img_8401-hdr-1.jpg"), alt: "Nutanix office interior furnished by SpaceMS", type: "Corporate Offices" },
      { src: p("nutanix-img_8403-hdr-1.jpg"), alt: "Nutanix workspace furnished by SpaceMS", type: "Workstations" },
      { src: p("nutanix-img_8405-hdr-1.jpg"), alt: "Nutanix office furniture installation by SpaceMS", type: "Collaborative Spaces" },
      { src: p("nutanix-img_8407-hdr-1.jpg"), alt: "Nutanix workplace furniture by SpaceMS", type: "Corporate Offices" },
    ],
  },
  {
    slug: "infosys-chennai",
    name: "Infosys Chennai",
    location: "Chennai",
    officialUrl: "https://www.spacems.com/project/infosys-chennai/",
    photos: [
      { src: p("infosys-chennai-1.jpg"), alt: "Infosys Chennai open-plan workstations by SpaceMS", type: "Workstations" },
      { src: p("infosys-chennai-2.jpg"), alt: "Infosys Chennai workstation clusters with planters by SpaceMS", type: "Workstations" },
      { src: p("infosys-chennai-3.jpg"), alt: "Infosys Chennai office floor furnished by SpaceMS", type: "Corporate Offices" },
      { src: p("infosys-chennai-4.jpg"), alt: "Infosys Chennai workstations and storage by SpaceMS", type: "Workstations" },
    ],
  },
  {
    slug: "infosys-chennai-phase-1",
    name: "Infosys, Chennai (Phase-1)",
    location: "Chennai",
    officialUrl: "https://www.spacems.com/project/infosyschennaiphase-1/",
    photos: [
      { src: p("infosys-chennai-phase-1-2.jpg"), alt: "Infosys Chennai Phase-1 workstation with screens by SpaceMS", type: "Workstations" },
      { src: p("infosys-chennai-phase-1-3.jpg"), alt: "Infosys Chennai Phase-1 workstations with planter boxes by SpaceMS", type: "Workstations" },
      { src: p("infosys-chennai-phase-1-4.jpg"), alt: "Infosys Chennai Phase-1 workstation rows with planters by SpaceMS", type: "Collaborative Spaces" },
      { src: p("infosys-chennai-phase-1-1.jpg"), alt: "Infosys Chennai Phase-1 desks with privacy screens by SpaceMS", type: "Workstations" },
    ],
  },
  {
    slug: "infosys-phase-2",
    name: "Infosys (Phase-2)",
    officialUrl: "https://www.spacems.com/project/infosysphase-2/",
    photos: [
      { src: p("infosys-phase-2-3.jpeg"), alt: "Infosys Phase-2 workstation with screens and pedestal by SpaceMS", type: "Workstations" },
      { src: p("infosys-phase-2-4.jpeg"), alt: "Infosys Phase-2 cluster workstations by SpaceMS", type: "Workstations" },
      { src: p("infosys-phase-2-2.jpeg"), alt: "Infosys Phase-2 linear workstations by SpaceMS", type: "Workstations" },
      { src: p("infosys-phase-2-1.jpeg"), alt: "Infosys Phase-2 round meeting table by SpaceMS", type: "Conference Rooms" },
    ],
  },
  {
    slug: "hitachi",
    name: "Hitachi",
    officialUrl: "https://www.spacems.com/project/hitachi/",
    photos: [
      { src: p("hitachi-1.jpeg"), alt: "Hitachi open-plan office workstations by SpaceMS", type: "Corporate Offices" },
      { src: p("hitachi-2.jpeg"), alt: "Hitachi workstation rows by SpaceMS", type: "Workstations" },
      { src: p("hitachi-3.jpeg"), alt: "Hitachi office floor furnished by SpaceMS", type: "Corporate Offices" },
      { src: p("hitachi-4.jpeg"), alt: "Hitachi workstation detail by SpaceMS", type: "Workstations" },
    ],
  },
  {
    slug: "space-x-alorica",
    name: "SPACE X Alorica",
    location: "Bangalore & Mohali",
    note: "Integrated workspace solutions for Alorica across Bangalore and Mohali.",
    officialUrl: "https://www.spacems.com/project/space-x-alorica/",
    photos: [
      { src: p("alorica-1.jpeg"), alt: "Alorica breakout lounge with orange lounge chairs by SpaceMS", type: "Collaborative Spaces" },
      { src: p("alorica-2.jpeg"), alt: "Alorica lounge seating in blue and orange by SpaceMS", type: "Collaborative Spaces" },
      { src: p("alorica-3.jpeg"), alt: "Alorica soft seating and coffee table by SpaceMS", type: "Collaborative Spaces" },
      { src: p("alorica-4.jpeg"), alt: "Alorica reception sofa by SpaceMS", type: "Collaborative Spaces" },
    ],
  },
  {
    slug: "tec-helios",
    name: "TEC Helios",
    officialUrl: "https://www.spacems.com/project/tec-helios/",
    photos: [
      { src: p("tec-helios-7330440b.jpg"), alt: "TEC Helios workspace furnished by SpaceMS", type: "Corporate Offices" },
      { src: p("tec-helios-2b024c67.jpg"), alt: "TEC Helios office furniture by SpaceMS", type: "Executive Cabins" },
      { src: p("tec-helios-7b7b1e47.jpg"), alt: "TEC Helios interior furnished by SpaceMS", type: "Conference Rooms" },
      { src: p("tec-helios-212978c5.jpg"), alt: "TEC Helios furniture installation by SpaceMS", type: "Corporate Offices" },
    ],
  },
];

export const projectTypes: ProjectType[] = ["Corporate Offices", "Workstations", "Executive Cabins", "Conference Rooms", "Collaborative Spaces"];

/** Illustrative inspiration imagery (licensed stock, not SpaceMS projects). */
export const inspiration = [
  { src: "/assets/hero/large-conference-room.webp", alt: "Large conference room with long table", type: "Conference Rooms" as ProjectType },
  { src: "/assets/hero/glass-meeting-room.webp", alt: "Glass-walled meeting room", type: "Conference Rooms" as ProjectType },
  { src: "/assets/hero/collaborative-lounge.webp", alt: "Collaborative lounge with sofa and chairs", type: "Collaborative Spaces" as ProjectType },
  { src: "/assets/executive-furniture/executive-cabin-dark.webp", alt: "Executive cabin with desk and storage", type: "Executive Cabins" as ProjectType },
  { src: "/assets/executive-furniture/executive-desk-wood.webp", alt: "Executive desk in a wood-panelled cabin", type: "Executive Cabins" as ProjectType },
  { src: "/assets/hero/marble-reception-lobby.webp", alt: "Reception lobby with marble desk", type: "Corporate Offices" as ProjectType },
];
