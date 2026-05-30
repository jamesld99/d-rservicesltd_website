export const business = {
  /** Trading name used in marketing and day-to-day customer communications. */
  name: "D & R Services",
  alternateName: "D And R Services",
  company: {
    /** Registered legal entity name. */
    legalName: "D & R Services Ltd",
    legalNameFull: "D & R Services Limited",
    type: "Private Limited Company",
    jurisdiction: "England and Wales",
    /** Add your Companies House registration number when available. */
    companyNumber: "",
    /** Optional — add if the business is VAT registered. */
    vatNumber: "",
    registeredOffice: {
      unit: "Unit 40",
      streetAddress: "Springhill Ind Park, Colliers Way",
      locality: "Arley",
      city: "Coventry",
      county: "Warwickshire",
      postcode: "CV7 8HN",
      country: "GB",
      countryName: "United Kingdom",
    },
    companiesHouseUrl: "https://find-and-update.company-information.service.gov.uk/",
  },
  type: "Automotive Workshop",
  phone: "01676 541569",
  phoneTel: "01676541569",
  email: "info@drservices.co.uk",
  url: "https://www.drservices.co.uk",
  description:
    "Trusted local garage in Arley, Coventry offering MOT testing, vehicle servicing, repairs, air conditioning, car body repairs, and motorhome MOT.",
  address: {
    unit: "Unit 40",
    streetAddress: "Springhill Ind Park, Colliers Way",
    locality: "Arley",
    city: "Coventry",
    county: "Warwickshire",
    postcode: "CV7 8HN",
    country: "GB",
    countryName: "United Kingdom",
  },
  geo: {
    latitude: 52.4789,
    longitude: -1.4567,
  },
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      days: ["Saturday"],
      opens: "08:00",
      closes: "13:00",
    },
    {
      days: ["Sunday"],
      opens: null,
      closes: null,
    },
  ],
  serviceAreas: ["Arley", "Warwickshire"],
  services: [
    "MOT Testing",
    "Vehicle Servicing",
    "Vehicle Repairs",
    "Air Conditioning Services",
    "Car Body Repairs",
    "Motorhome MOT",
    "Garage Services",
  ],
  social: {
    googleMaps:
      "https://www.google.com/maps/search/?api=1&query=D+%26+R+Services+Colliers+Way+Arley+Coventry+CV7+8HN",
  },
} as const;

type FormattedAddressOptions = {
  includeUnit?: boolean;
  includeCountry?: boolean;
};

export function getFormattedAddress(options: FormattedAddressOptions = {}): string {
  const { includeUnit = true, includeCountry = true } = options;
  const { unit, streetAddress, locality, city, postcode, countryName } =
    business.address;
  const parts = [
    includeUnit ? unit : null,
    streetAddress,
    locality,
    city,
    postcode,
    includeCountry ? countryName : null,
  ].filter(Boolean);
  return parts.join(", ");
}

export function getOpeningHoursDisplay(): string[] {
  return [
    "Monday–Friday: 08:00–18:00",
    "Saturday: 08:00–13:00",
    "Sunday: Closed",
  ];
}

export function getDirectionsUrl(): string {
  const destination = encodeURIComponent(getFormattedAddress());
  return `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
}

export function getGoogleMapsEmbedUrl(): string {
  const query = encodeURIComponent(getFormattedAddress());
  return `https://maps.google.com/maps?q=${query}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

export function getRegisteredOfficeAddress(): string {
  const { unit, streetAddress, locality, city, postcode, countryName } =
    business.company.registeredOffice;
  return [unit, streetAddress, locality, city, postcode, countryName].join(", ");
}

export function getTradingAsLine(): string {
  return `${business.company.legalName} (trading as ${business.name})`;
}

export function getCompanyLegalLines(): string[] {
  const lines = [
    getTradingAsLine(),
    `${business.company.type} registered in ${business.company.jurisdiction}.`,
  ];

  if (business.company.companyNumber) {
    lines.push(`Company number ${business.company.companyNumber}.`);
  }

  if (business.company.vatNumber) {
    lines.push(`VAT registration number ${business.company.vatNumber}.`);
  }

  lines.push(`Registered office: ${getRegisteredOfficeAddress()}.`);

  return lines;
}
