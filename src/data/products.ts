/**
 * Product categories.
 *
 * Image sources:
 *  - "spacems"      → image published on the official SpaceMS website (spacems.com)
 *  - "illustrative" → licensed stock photography (Unsplash License) used to illustrate the category.
 *                     These are NOT SpaceMS-manufactured products and are labelled as such on the site.
 *  - "supplied"     → asset supplied directly by SpaceMS for this project.
 * Full credits: /public/assets/IMAGE-SOURCES.md
 */

export type ImageSource = "spacems" | "illustrative" | "supplied";

export type ProductImage = {
  src: string;
  alt: string;
  source: ImageSource;
};

export type ProductCategory = {
  slug: string;
  name: string;
  shortName?: string;
  eyebrow: string;
  summary: string;
  intro: string;
  /** Typical applications — descriptive only, not specifications. */
  applications: string[];
  /** Design considerations offered — descriptive only, no invented specifications. */
  considerations: { title: string; text: string }[];
  cover: ProductImage;
  gallery: ProductImage[];
  href: string;
};

const a = (folder: string, file: string) => `/assets/${folder}/${file}`;

export const categories: ProductCategory[] = [
  {
    slug: "hat",
    name: "HAT – Height Adjustable Tables",
    shortName: "HAT",
    eyebrow: "Signature product",
    summary:
      "Electrically height-adjustable tables that let people move between sitting and standing at the touch of a switch.",
    intro:
      "HAT is the SpaceMS Height Adjustable Table: a flexible workspace solution that lets users move between sitting and standing positions using a control switch under the tabletop.",
    applications: ["Individual workstations", "Focus and task areas", "Shared and hot-desking zones", "Leadership cabins"],
    considerations: [
      { title: "Sit or stand", text: "Move between sitting and standing positions through the working day." },
      { title: "Touch control", text: "A control switch under the tabletop raises and lowers the desk." },
      { title: "Contemporary form", text: "A clean frame with two vertical legs and horizontal floor supports." },
    ],
    cover: { src: a("hat", "hat-product-reference.png"), alt: "SpaceMS HAT height adjustable table with wooden tabletop and white two-leg frame", source: "supplied" },
    gallery: [
      { src: a("hat", "hat-product-reference.png"), alt: "SpaceMS HAT height adjustable table, three-quarter studio view", source: "supplied" },
    ],
    href: "/products/hat",
  },
  {
    slug: "workstations",
    name: "Workstations",
    eyebrow: "Open-plan systems",
    summary:
      "Modular workstation systems for open-plan offices, from compact clusters to long benching runs with privacy screens.",
    intro:
      "Workstations are where most of a workplace's day happens. SpaceMS designs and manufactures modular workstation systems that can be planned as clusters, linear benches or screened desks, and configured to the floor plate, team structure and finish palette of each project.",
    applications: ["Four- and six-person clusters", "Open-plan benching", "Screened and cubicle layouts", "Collaborative team zones"],
    considerations: [
      { title: "Modular planning", text: "Systems that extend, divide and reconfigure as teams grow." },
      { title: "Privacy screens", text: "Desk-mounted screens to balance openness with focus." },
      { title: "Cable management", text: "Integrated routes for power and data to keep desks clear." },
      { title: "Custom finishes", text: "Finish, colour palette and scale tailored to each project." },
    ],
    cover: { src: a("workstations", "spacems-workstation.jpg"), alt: "Modular office workstations with screens and storage pedestals", source: "spacems" },
    gallery: [
      { src: a("workstations", "spacems-workstation.jpg"), alt: "Modular office workstations with screens and storage pedestals", source: "spacems" },
      { src: a("workstations", "open-plan-benching-workstations.webp"), alt: "Open-plan office with long benching workstations and task chairs", source: "illustrative" },
      { src: a("workstations", "white-desk-rows-frosted-partitions.webp"), alt: "Rows of white workstations with frosted partitions in an open-plan office", source: "illustrative" },
      { src: a("workstations", "cubicle-workstations-privacy-screens.webp"), alt: "Cubicle workstations with tall privacy screens and black task chairs", source: "illustrative" },
      { src: a("workstations", "linear-workstation-rows.webp"), alt: "Linear workstation rows beneath suspended linear lighting", source: "illustrative" },
      { src: a("workstations", "collaborative-bench-desks.webp"), alt: "Collaborative bench desks with task chairs in a bright office", source: "illustrative" },
    ],
    href: "/products/workstations",
  },
  {
    slug: "office-desks",
    name: "Office Desks",
    eyebrow: "Individual work",
    summary: "Clean-lined desks and work tables for individual work, managers' rooms and collaborative high tables.",
    intro:
      "From a single focused desk to high tables for quick collaboration, SpaceMS office desks pair simple, durable forms with considered proportions, so they suit both private rooms and open workplaces.",
    applications: ["Single-person desks", "Manager and team-lead rooms", "High tables for quick meetings", "Touchdown and flexible areas"],
    considerations: [
      { title: "Minimal forms", text: "Clean frames and tops that sit quietly in any interior." },
      { title: "Pedestal pairing", text: "Designed to work with mobile pedestals and storage." },
      { title: "Tailored sizes", text: "Scale and finishes adapted to each room and brief." },
    ],
    cover: { src: a("office-desks", "minimalist-wooden-desk.webp"), alt: "Minimalist wooden office desk beside a window with a plant", source: "illustrative" },
    gallery: [
      { src: a("office-desks", "minimalist-wooden-desk.webp"), alt: "Minimalist wooden office desk beside a window with a plant", source: "illustrative" },
      { src: a("hero", "executive-desk-studio-banner.jpg"), alt: "Office desk with integrated pedestal and ergonomic chair on a white background", source: "spacems" },
      { src: a("office-desks", "contemporary-desk-setting.webp"), alt: "Contemporary office desks with computers and plants", source: "illustrative" },
      { src: a("office-desks", "single-desk-by-window.webp"), alt: "Single wooden desk with laptop in a bright office", source: "illustrative" },
      { src: a("office-desks", "spacems-high-table.jpg"), alt: "High collaborative tables with bar-height seating", source: "spacems" },
    ],
    href: "/products/office-desks",
  },
  {
    slug: "executive-furniture",
    name: "Executive Furniture",
    eyebrow: "Leadership cabins",
    summary: "Executive desks, credenzas and cabin storage for leadership spaces that need presence and calm.",
    intro:
      "Executive cabins set the tone for an organisation. SpaceMS cabin tables and executive furniture combine generous work surfaces, coordinated storage and refined finishes, planned around how each leader works and meets.",
    applications: ["CEO and director cabins", "Executive desks with return", "Credenzas and back storage", "Cabin meeting corners"],
    considerations: [
      { title: "Coordinated suites", text: "Desk, credenza and storage planned as one composition." },
      { title: "Material palette", text: "Finishes and colours selected to suit the interior scheme." },
      { title: "Discreet services", text: "Power and data routed to keep surfaces uncluttered." },
    ],
    cover: { src: a("executive-furniture", "executive-cabin-bookshelves.webp"), alt: "Executive cabin with large desk and wall-to-wall bookshelves", source: "illustrative" },
    gallery: [
      { src: a("executive-furniture", "executive-cabin-bookshelves.webp"), alt: "Executive cabin with large desk and wall-to-wall bookshelves", source: "illustrative" },
      { src: a("executive-furniture", "spacems-cabin-table.jpg"), alt: "Cabin table with light top and slim frame", source: "spacems" },
      { src: a("executive-furniture", "executive-desk-wood.webp"), alt: "Wooden executive desk with leather chair", source: "illustrative" },
      { src: a("executive-furniture", "executive-cabin-dark.webp"), alt: "Executive cabin with dark feature wall, desk lamp and storage", source: "illustrative" },
      { src: a("executive-furniture", "executive-office-window.webp"), alt: "Executive office with desk, chair and large window", source: "illustrative" },
    ],
    href: "/products/executive-furniture",
  },
  {
    slug: "conference-tables",
    name: "Conference Tables",
    eyebrow: "Meeting & boardroom",
    summary: "Boardroom and meeting tables, from small huddle tables to long boardrooms with integrated cable management.",
    intro:
      "Meeting rooms are where decisions are made. SpaceMS meeting and conference tables are planned around room size, seating and technology, with integrated cable management for connected meetings.",
    applications: ["Boardrooms", "Large meeting rooms", "Huddle and project rooms", "Training and collaboration rooms"],
    considerations: [
      { title: "Integrated cabling", text: "Access points for power and data built into the table." },
      { title: "Scaled to the room", text: "Lengths and forms planned to suit seating and circulation." },
      { title: "Presence", text: "Top and base finishes that suit the room's architecture." },
    ],
    cover: { src: a("conference-tables", "boardroom-long-table.webp"), alt: "Modern boardroom with long conference table and upholstered chairs", source: "illustrative" },
    gallery: [
      { src: a("conference-tables", "boardroom-long-table.webp"), alt: "Modern boardroom with long conference table and upholstered chairs", source: "illustrative" },
      { src: a("conference-tables", "spacems-meeting-room.jpg"), alt: "Meeting table with integrated cable access and task chairs", source: "spacems" },
      { src: a("conference-tables", "oval-meeting-table.webp"), alt: "Meeting room with oval table and chairs", source: "illustrative" },
      { src: a("conference-tables", "large-boardroom-white-chairs.webp"), alt: "Large boardroom with long table and white chairs", source: "illustrative" },
      { src: a("conference-tables", "wooden-conference-table.webp"), alt: "Wooden conference table with chairs beside a window", source: "illustrative" },
      { src: a("conference-tables", "boardroom-city-view.webp"), alt: "Boardroom table with panoramic city view at sunset", source: "illustrative" },
    ],
    href: "/products/conference-tables",
  },
  {
    slug: "ergonomic-seating",
    name: "Ergonomic Seating",
    eyebrow: "Chairs",
    summary: "Task, mesh and executive chairs that support people through long working days.",
    intro:
      "A good chair is one of the most personal pieces of furniture in an office. SpaceMS offers task, mesh and executive seating that supports comfortable, adjustable posture at workstations, in cabins and in meeting rooms.",
    applications: ["Task seating for workstations", "Mesh-back chairs", "Executive chairs", "Meeting and visitor chairs"],
    considerations: [
      { title: "Adjustability", text: "Seating that adapts to different people and tasks." },
      { title: "Breathable comfort", text: "Mesh and upholstered options for long working hours." },
      { title: "Family of styles", text: "Coordinated seating across workstations, cabins and meeting rooms." },
    ],
    cover: { src: a("ergonomic-seating", "spacems-chairs.jpg"), alt: "Ergonomic mesh office chair with adjustable armrests", source: "spacems" },
    gallery: [
      { src: a("ergonomic-seating", "spacems-chairs.jpg"), alt: "Ergonomic mesh office chair with adjustable armrests", source: "spacems" },
      { src: a("ergonomic-seating", "mesh-task-chair.webp"), alt: "Mesh-back task chair beside a wooden desk", source: "illustrative" },
      { src: a("ergonomic-seating", "ergonomic-chair-mesh-back.webp"), alt: "Ergonomic office chair with mesh back and adjustable arms", source: "illustrative" },
      { src: a("ergonomic-seating", "grey-ergonomic-chair.webp"), alt: "Grey ergonomic office chair next to a desk", source: "illustrative" },
      { src: a("ergonomic-seating", "executive-task-chair.webp"), alt: "Upholstered executive task chair beside a white desk", source: "illustrative" },
    ],
    href: "/products/ergonomic-seating",
  },
  {
    slug: "soft-seating",
    name: "Soft Seating",
    eyebrow: "Lounge & reception",
    summary: "Lounge, reception and breakout seating that gives the workplace places to pause, wait and meet informally.",
    intro:
      "Not all work happens at a desk. SpaceMS soft seating creates reception areas, breakout lounges and informal meeting points that make a workplace feel welcoming.",
    applications: ["Reception and waiting areas", "Breakout lounges", "Informal collaboration", "Cafés and social spaces"],
    considerations: [
      { title: "Upholstery choice", text: "Fabrics and colours chosen to suit the brand and interior." },
      { title: "Flexible layouts", text: "Sofas, lounge chairs and ottomans planned as groupings." },
      { title: "Durable comfort", text: "Built for frequent use in shared spaces." },
    ],
    cover: { src: a("soft-seating", "office-lounge-area.webp"), alt: "Office lounge area with contemporary lounge chairs and rug", source: "illustrative" },
    gallery: [
      { src: a("soft-seating", "office-lounge-area.webp"), alt: "Office lounge area with contemporary lounge chairs and rug", source: "illustrative" },
      { src: a("soft-seating", "spacems-soft-seating.jpg"), alt: "Soft seating booth with upholstered panels", source: "spacems" },
      { src: a("soft-seating", "lounge-chairs-breakout.webp"), alt: "Breakout area with lounge chairs and floor lamp", source: "illustrative" },
      { src: a("soft-seating", "reception-waiting-area.webp"), alt: "Reception waiting area with sofas and plants", source: "illustrative" },
      { src: a("soft-seating", "reception-sofa-seating.webp"), alt: "Reception lounge with sofa seating", source: "illustrative" },
    ],
    href: "/products/soft-seating",
  },
  {
    slug: "storage-solutions",
    name: "Storage Solutions",
    eyebrow: "Storage",
    summary: "Cabinets, lockers, credenzas, shelving and filing systems that keep workplaces organised.",
    intro:
      "Well-planned storage keeps a workplace calm. SpaceMS storage solutions include cabinets, lockers, filing and shelving systems, coordinated with workstations and cabins so they read as part of the interior.",
    applications: ["Full-height and low cabinets", "Personal lockers", "Filing systems", "Shelving and display", "Credenzas"],
    considerations: [
      { title: "Modular systems", text: "Units that combine into walls, partitions and islands." },
      { title: "Personal storage", text: "Lockers and pedestals for agile and assigned seating." },
      { title: "Coordinated finishes", text: "Matched to workstation and cabin palettes." },
    ],
    cover: { src: a("storage-solutions", "spacems-storage.jpg"), alt: "Office storage cabinets in a coordinated finish", source: "spacems" },
    gallery: [
      { src: a("storage-solutions", "spacems-storage.jpg"), alt: "Office storage cabinets in a coordinated finish", source: "spacems" },
      { src: a("storage-solutions", "modular-white-cabinets.webp"), alt: "Group of modular white storage cabinets", source: "illustrative" },
      { src: a("storage-solutions", "office-lockers.webp"), alt: "White personal lockers in an office corridor", source: "illustrative" },
      { src: a("storage-solutions", "metal-filing-cabinets.webp"), alt: "Rows of metal filing cabinets", source: "illustrative" },
      { src: a("storage-solutions", "shelving-with-binders.webp"), alt: "Open shelving filled with binders and folders", source: "illustrative" },
      { src: a("storage-solutions", "metal-locker-cabinet.webp"), alt: "Grey metal storage cabinet on a white background", source: "illustrative" },
    ],
    href: "/products/storage-solutions",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const standardCategories = categories.filter((c) => c.slug !== "hat");
