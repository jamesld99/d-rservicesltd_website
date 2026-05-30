export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/workshop/workshop-1.jpg",
    alt: "Automotive workshop at D & R Services in Arley, Coventry",
    caption: "Our Arley workshop",
  },
  {
    src: "/images/workshop/workshop-2.jpg",
    alt: "Vehicle being serviced on a ramp at D & R Services garage",
    caption: "Professional servicing bays",
  },
  {
    src: "/images/workshop/experienced-technicians.jpg",
    alt: "Mechanic inspecting a vehicle engine with a torch at D & R Services garage in Arley",
    caption: "Experienced technicians",
  },
  {
    src: "/images/workshop/mot-testing-facilities.jpg",
    alt: "Mechanic carrying out an under-vehicle inspection on a ramp at D & R Services MOT workshop in Arley",
    caption: "MOT testing facilities",
  },
  {
    src: "/images/workshop/workshop-5.jpg",
    alt: "Car repair and maintenance work at D & R Services",
    caption: "Repairs and maintenance",
  },
  {
    src: "/images/workshop/workshop-6.jpg",
    alt: "Customer reception area at D & R Services garage Arley",
    caption: "Friendly local service",
  },
];
