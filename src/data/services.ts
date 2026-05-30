export type ServiceItem = {
  slug: string;
  title: string;
  shortDescription: string;
  targetKeyword: string;
  icon: string;
  href: string;
};

export const services: ServiceItem[] = [
  {
    slug: "mot-testing",
    title: "MOT Testing",
    shortDescription:
      "DVSA-approved MOT testing for cars, vans, and specialist vehicles in Arley, Coventry.",
    targetKeyword: "MOT Testing Arley",
    icon: "clipboard-check",
    href: "/services/mot-testing",
  },
  {
    slug: "class-3-mot",
    title: "Class 3 MOT",
    shortDescription:
      "MOT testing for three-wheeled vehicles up to 450kg unladen weight.",
    targetKeyword: "Class 3 MOT Coventry",
    icon: "car",
    href: "/services/class-3-mot",
  },
  {
    slug: "class-4-mot",
    title: "Class 4 MOT",
    shortDescription:
      "Standard MOT for most cars, taxis, and light vans up to 3,000kg.",
    targetKeyword: "Class 4 MOT Coventry",
    icon: "car-front",
    href: "/services/class-4-mot",
  },
  {
    slug: "class-5-mot",
    title: "Class 5 MOT",
    shortDescription:
      "MOT testing for larger passenger vehicles with more than 12 seats.",
    targetKeyword: "Class 5 MOT Coventry",
    icon: "bus",
    href: "/services/class-5-mot",
  },
  {
    slug: "class-7-mot",
    title: "Class 7 MOT",
    shortDescription:
      "MOT for commercial goods vehicles between 3,000kg and 3,500kg DGW.",
    targetKeyword: "Class 7 MOT Coventry",
    icon: "truck",
    href: "/services/class-7-mot",
  },
  {
    slug: "vehicle-servicing",
    title: "Vehicle Servicing",
    shortDescription:
      "Interim, full, and manufacturer-schedule servicing to keep your vehicle reliable.",
    targetKeyword: "Vehicle Servicing Coventry",
    icon: "wrench",
    href: "/services/vehicle-servicing",
  },
  {
    slug: "vehicle-repairs",
    title: "Vehicle Repairs",
    shortDescription:
      "Diagnostics and repairs for brakes, suspension, engine, and electrical faults.",
    targetKeyword: "Car Repairs Coventry",
    icon: "settings",
    href: "/services/vehicle-repairs",
  },
  {
    slug: "air-conditioning",
    title: "Air Conditioning",
    shortDescription:
      "Air con regas, leak detection, and system repairs for year-round comfort.",
    targetKeyword: "Car Air Conditioning Coventry",
    icon: "snowflake",
    href: "/services/air-conditioning",
  },
  {
    slug: "car-body-repairs",
    title: "Car Body Repairs",
    shortDescription:
      "Panel repairs, dent removal, and cosmetic bodywork restoration.",
    targetKeyword: "Car Body Repairs Coventry",
    icon: "hammer",
    href: "/services/car-body-repairs",
  },
  {
    slug: "motorhome-mot",
    title: "Motorhome MOT",
    shortDescription:
      "MOT testing and maintenance for motorhomes and leisure vehicles.",
    targetKeyword: "Motorhome MOT Coventry",
    icon: "caravan",
    href: "/services/motorhome-mot",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
