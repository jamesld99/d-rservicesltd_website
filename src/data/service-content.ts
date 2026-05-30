export type ServiceContent = {
  whatIsIt: string;
  whoNeedsIt: string;
  whyImportant: string;
  typicalCost: string;
  typicalDuration: string;
  whyChooseUs: string;
  faqs: { question: string; answer: string }[];
  relatedLinks: { label: string; href: string }[];
};

export const serviceContent: Record<string, ServiceContent> = {
  "mot-testing": {
    whatIsIt:
      "MOT testing is the annual legal inspection required for most vehicles over three years old in the UK. It checks that your vehicle meets minimum safety and environmental standards set by the DVSA.",
    whoNeedsIt:
      "Any car, van, or specialist vehicle that requires an annual MOT certificate to remain legal on UK roads. Most private cars need a Class 4 MOT.",
    whyImportant:
      "Driving without a valid MOT is illegal and may invalidate your insurance. The test identifies safety defects before they become dangerous.",
    typicalCost:
      "The maximum MOT test fee is set by the DVSA. Class 4 MOT tests are capped at £54.85. Repairs or retests, if needed, are quoted separately.",
    typicalDuration:
      "Most MOT tests take 45–60 minutes. If minor repairs are needed for a retest, we will advise on timing.",
    whyChooseUs:
      "D & R Services offers DVSA-approved MOT testing from our Arley workshop, with honest advice if repairs are needed and clear communication throughout.",
    faqs: [
      {
        question: "Can I drive without an MOT?",
        answer:
          "No. Driving without a valid MOT is illegal except when driving directly to a pre-booked MOT test.",
      },
      {
        question: "What happens if my car fails?",
        answer:
          "We explain each failure item clearly and provide a quote for repairs. Partial retests may apply within a set period for certain items.",
      },
    ],
    relatedLinks: [
      { label: "Class 4 MOT", href: "/services/class-4-mot" },
      { label: "MOT Checklist", href: "/blog/mot-checklist-for-uk-drivers" },
      { label: "Our Garage in Arley", href: "/locations/arley" },
    ],
  },
  "class-3-mot": {
    whatIsIt:
      "A Class 3 MOT is the statutory test for three-wheeled vehicles up to 450kg unladen weight, excluding motorcycles with sidecars in certain categories.",
    whoNeedsIt:
      "Owners of qualifying three-wheeled vehicles that require an annual MOT under UK regulations.",
    whyImportant:
      "Ensures three-wheeled vehicles meet the same core safety and emissions standards as other road-legal vehicles.",
    typicalCost:
      "Class 3 MOT fees are set by the DVSA. Contact us for current pricing and availability.",
    typicalDuration: "Typically 45–60 minutes depending on vehicle condition.",
    whyChooseUs:
      "Our technicians understand the specific requirements of Class 3 MOT testing and provide clear results and advice.",
    faqs: [
      {
        question: "Is a three-wheeler Class 3 or Class 4?",
        answer:
          "Most three-wheeled vehicles up to 450kg unladen weight require a Class 3 MOT. We can confirm based on your vehicle details.",
      },
    ],
    relatedLinks: [
      { label: "MOT Testing", href: "/services/mot-testing" },
      { label: "MOT Classes Explained", href: "/blog/understanding-mot-classes-explained" },
    ],
  },
  "class-4-mot": {
    whatIsIt:
      "Class 4 is the standard MOT test for most cars, private hire vehicles, ambulances, and light vans up to 3,000kg design gross weight.",
    whoNeedsIt:
      "The majority of UK car and light van owners whose vehicles are over three years old.",
    whyImportant:
      "A Class 4 MOT confirms your vehicle is safe and road-legal, covering brakes, lights, tyres, emissions, and structural items.",
    typicalCost:
      "The DVSA maximum fee for a Class 4 MOT is £54.85. Additional repair costs are quoted separately if required.",
    typicalDuration: "45–60 minutes for a standard test.",
    whyChooseUs:
      "Based in Arley, Coventry, we offer convenient Class 4 MOT testing with experienced testers and transparent communication.",
    faqs: [
      {
        question: "Does a Class 4 MOT cover my car?",
        answer:
          "If you drive a standard car or light van under 3,000kg, you almost certainly need a Class 4 MOT.",
      },
    ],
    relatedLinks: [
      { label: "MOT Testing Arley", href: "/services/mot-testing" },
      { label: "Garage in Arley", href: "/locations/arley" },
    ],
  },
  "class-5-mot": {
    whatIsIt:
      "Class 5 MOT testing applies to larger passenger vehicles with more than 12 seats, excluding vehicles covered by Class 4.",
    whoNeedsIt:
      "Operators of minibuses, coaches, and other large passenger vehicles that fall within Class 5 regulations.",
    whyImportant:
      "Passenger-carrying vehicles must meet strict safety standards to protect occupants and other road users.",
    typicalCost:
      "Class 5 MOT fees vary by vehicle size. Call 01676 541569 for a quote.",
    typicalDuration: "Typically 1–2 hours depending on vehicle size and condition.",
    whyChooseUs:
      "We provide Class 5 MOT testing with thorough inspection and clear reporting for fleet and private operators.",
    faqs: [
      {
        question: "Do minibuses need Class 5 MOT?",
        answer:
          "Many minibuses with more than 12 seats require a Class 5 MOT. Contact us with your registration to confirm.",
      },
    ],
    relatedLinks: [
      { label: "MOT Testing", href: "/services/mot-testing" },
      { label: "Motorhome MOT", href: "/services/motorhome-mot" },
    ],
  },
  "class-7-mot": {
    whatIsIt:
      "Class 7 MOT testing covers goods vehicles with a design gross weight between 3,000kg and 3,500kg.",
    whoNeedsIt:
      "Owners and operators of larger commercial vans and goods vehicles within the Class 7 weight bracket.",
    whyImportant:
      "Commercial vehicles carry heavier loads and require rigorous safety checks to remain compliant and safe.",
    typicalCost:
      "Class 7 MOT fees are set by the DVSA. Contact us for current rates.",
    typicalDuration: "Typically 1–1.5 hours.",
    whyChooseUs:
      "Our Arley workshop handles Class 7 MOT testing with practical advice for commercial vehicle operators.",
    faqs: [
      {
        question: "Is my van Class 4 or Class 7?",
        answer:
          "Vans up to 3,000kg DGW typically need Class 4. Between 3,000kg and 3,500kg DGW requires Class 7.",
      },
    ],
    relatedLinks: [
      { label: "Class 4 MOT", href: "/services/class-4-mot" },
      { label: "Vehicle Repairs", href: "/services/vehicle-repairs" },
    ],
  },
  "vehicle-servicing": {
    whatIsIt:
      "Vehicle servicing is scheduled maintenance that keeps your car running reliably, including oil changes, filter replacements, and comprehensive safety checks.",
    whoNeedsIt:
      "All vehicle owners who want to maintain reliability, fuel efficiency, warranty compliance, and resale value.",
    whyImportant:
      "Regular servicing catches wear before it causes breakdowns and helps your vehicle perform as the manufacturer intended.",
    typicalCost:
      "Interim services typically start from around £99–£149. Full services vary by vehicle make and model. We provide quotes before work begins.",
    typicalDuration: "Interim services: 1–2 hours. Full services: 2–4 hours.",
    whyChooseUs:
      "D & R Services offers honest, transparent servicing with itemised invoices and advice tailored to your vehicle and mileage.",
    faqs: [
      {
        question: "Interim or full service?",
        answer:
          "Interim services suit high-mileage drivers between full services. Full services are more comprehensive and typically annual.",
      },
    ],
    relatedLinks: [
      { label: "How Often to Service", href: "/blog/how-often-should-you-service-your-car" },
      { label: "Vehicle Repairs", href: "/services/vehicle-repairs" },
    ],
  },
  "vehicle-repairs": {
    whatIsIt:
      "Vehicle repairs cover diagnosis and rectification of mechanical, electrical, and structural faults affecting performance and safety.",
    whoNeedsIt:
      "Any driver experiencing warning lights, unusual noises, handling issues, or failed MOT items requiring repair.",
    whyImportant:
      "Prompt repairs prevent minor faults from escalating into expensive damage and keep your vehicle safe on the road.",
    typicalCost:
      "Repair costs depend on the fault. We diagnose first and provide a clear quote before any work is approved.",
    typicalDuration:
      "Simple repairs may be same-day. Complex faults vary — we keep you informed throughout.",
    whyChooseUs:
      "Our experienced technicians provide honest diagnostics, fair pricing, and quality workmanship for local drivers across Warwickshire.",
    faqs: [
      {
        question: "Do you repair all makes and models?",
        answer:
          "Yes. We work on most makes and models including classic cars. Call with your registration for specific advice.",
      },
    ],
    relatedLinks: [
      { label: "Signs Your Car Needs Repairs", href: "/blog/signs-your-car-needs-repairs" },
      { label: "MOT Testing", href: "/services/mot-testing" },
    ],
  },
  "air-conditioning": {
    whatIsIt:
      "Air conditioning services include regassing, leak detection, compressor checks, and repairs to restore efficient cabin cooling.",
    whoNeedsIt:
      "Drivers whose air con is blowing warm, weak, or has an unpleasant smell — or as part of biennial maintenance.",
    whyImportant:
      "A properly maintained system improves comfort, reduces compressor strain, and prevents costly component failure.",
    typicalCost:
      "Air con regas typically starts from around £60–£90 depending on refrigerant type. Leak repairs are quoted after diagnosis.",
    typicalDuration: "Regas: 45–60 minutes. Leak diagnosis may take longer.",
    whyChooseUs:
      "We provide air conditioning regas and repair with honest advice on whether a regas alone will solve the issue.",
    faqs: [
      {
        question: "How often should air con be regassed?",
        answer:
          "Every two years is a common recommendation, or sooner if cooling performance drops.",
      },
    ],
    relatedLinks: [
      { label: "Air Con Maintenance", href: "/blog/why-air-conditioning-maintenance-matters" },
      { label: "Vehicle Servicing", href: "/services/vehicle-servicing" },
    ],
  },
  "car-body-repairs": {
    whatIsIt:
      "Car body repairs restore damaged panels, remove dents, and improve the cosmetic appearance of your vehicle after minor accidents or wear.",
    whoNeedsIt:
      "Drivers with dented panels, scratches, rust spots, or cosmetic damage affecting appearance or resale value.",
    whyImportant:
      "Body damage can worsen over time, especially rust. Timely repair protects structural integrity and vehicle value.",
    typicalCost:
      "Costs vary widely by damage extent. We assess the panel and provide a written quote before work proceeds.",
    typicalDuration: "Minor repairs: same day to 1 day. Larger jobs vary.",
    whyChooseUs:
      "We combine practical body repair expertise with honest assessment — we will not recommend unnecessary work.",
    faqs: [
      {
        question: "Can you match my paint colour?",
        answer:
          "We aim to achieve the closest possible colour match for cosmetic repairs. Extent of match depends on paint age and condition.",
      },
    ],
    relatedLinks: [
      { label: "Vehicle Repairs", href: "/services/vehicle-repairs" },
      { label: "Garage in Arley", href: "/locations/arley" },
    ],
  },
  "motorhome-mot": {
    whatIsIt:
      "Motorhome MOT testing is the annual safety and emissions inspection required for motorhomes and many leisure vehicles over three years old.",
    whoNeedsIt:
      "Motorhome and campervan owners who need an annual MOT to keep their vehicle legally on UK roads.",
    whyImportant:
      "Motorhomes have additional habitation and structural elements checked alongside standard MOT items for safe travel.",
    typicalCost:
      "MOT fees depend on vehicle class and weight. Contact us with your motorhome details for accurate pricing.",
    typicalDuration: "Typically 1–2 hours depending on vehicle size.",
    whyChooseUs:
      "We understand the specific needs of motorhome owners and provide thorough MOT testing from our Coventry-area workshop.",
    faqs: [
      {
        question: "What MOT class is a motorhome?",
        answer:
          "Motorhome MOT class depends on weight and passenger capacity. Call us with your registration for confirmation.",
      },
    ],
    relatedLinks: [
      { label: "MOT Testing", href: "/services/mot-testing" },
      { label: "Class 5 MOT", href: "/services/class-5-mot" },
    ],
  },
};
