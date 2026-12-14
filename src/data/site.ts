/**
 * Company facts used across the site.
 * Source: https://www.spacems.com/ (Home, About Us, Manufacturing Capacity, Contact Us), read December 2026.
 * Only information published on the official website is used here. Do not add unverified facts.
 */

export const site = {
  name: "Space Management Systems",
  shortName: "SpaceMS",
  legalName: "SPACE Management Systems India Pvt Ltd",
  url: "https://www.spacems.com",
  tagline: "Spaces That Inspire. Workplaces That Perform.",
  description:
    "Space Management Systems (SpaceMS) designs and manufactures modular, ergonomic commercial office furniture and integrated workspace solutions from its manufacturing facility in Bangalore, India.",

  contact: {
    phone: "+91 77603 09524",
    phoneHref: "tel:+917760309524",
    email: "enquiries@spacems.com",
    emailHref: "mailto:enquiries@spacems.com",
    headOffice: {
      label: "Corporate Office & Factory",
      lines: [
        "Sy. No. 14/2, Bilwardahalli Village",
        "Gottigere, Jigani Hobli, Anekal (TK)",
        "Bangalore – 560083, India",
      ],
      mapQuery:
        "SPACE MANAGEMENT SYSTEMS INDIA PVT LTD, Bilwardahalli Village, Gottigere, Jigani Hobli, Anekal, Bangalore 560083",
    },
    experienceCentres: [
      {
        city: "Bangalore",
        lines: ["CEARS Plaza, 1st Floor, Residency Road", "Bangalore – 560 025, India"],
        map: "https://maps.app.goo.gl/gk8qcxWSARn7iU6r6",
      },
      {
        city: "Chennai",
        lines: [
          "1st Floor, Kurian Complex, 2/19 Railway Colony 1st Street",
          "Nelson Manickam Rd, Chennai, Tamil Nadu 600029",
        ],
        map: "https://maps.app.goo.gl/qesdfWeNh4tJd3Ww9",
      },
      {
        city: "Hyderabad",
        lines: [
          "4th Floor, 24, Karat Entertainment, Sai Vaibhav Layout",
          "Chitrapuri Colony, Manikonda, Hyderabad, Telangana 500104",
        ],
        map: "https://maps.app.goo.gl/mPFXt8f2wJLufPnx9",
      },
    ],
  },

  /** Only LinkedIn is published on the official site; other social links there are placeholders. */
  social: [{ label: "LinkedIn", href: "https://www.linkedin.com/company/space-management-systems-india/" }],

  /** Figures as stated on the official website. */
  stats: [
    { value: "2012", label: "Established" },
    { value: "10+", label: "Years in the industry" },
    { value: "5,000+", label: "Workspace projects delivered" },
    { value: "3,20,000+", label: "Sq. ft. manufacturing facility" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Products", href: "/products" },
  { label: "Projects", href: "/projects" },
  { label: "Manufacturing", href: "/manufacturing-capacity" },
  { label: "Contact", href: "/contact-us" },
] as const;
