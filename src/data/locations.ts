export type LocationItem = {
  slug: string;
  name: string;
  title: string;
  targetKeyword: string;
  description: string;
  href: string;
};

/** The single physical workshop — Unit 40, Springhill Ind Park, Arley. */
export const garageLocation: LocationItem = {
  slug: "arley",
  name: "Arley",
  title: "Our Garage in Arley",
  targetKeyword: "Garage in Arley",
  description:
    "D & R Services is a local garage based in Arley on Springhill Ind Park, providing MOT testing, servicing, and repairs.",
  href: "/locations/arley",
};

export const locationPages: LocationItem[] = [garageLocation];

/** @deprecated Use garageLocation or locationPages instead. */
export const locations = locationPages;

export function getLocationBySlug(slug: string) {
  return locationPages.find((location) => location.slug === slug);
}
