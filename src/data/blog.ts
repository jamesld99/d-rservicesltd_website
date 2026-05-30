export type BlogCategory =
  | "MOT Advice"
  | "Vehicle Maintenance"
  | "Seasonal Car Care"
  | "Air Conditioning Tips"
  | "Garage Advice";

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  datePublished: string;
  dateModified: string;
  readingTime: number;
  content: string;
};

export const blogCategories: BlogCategory[] = [
  "MOT Advice",
  "Vehicle Maintenance",
  "Seasonal Car Care",
  "Air Conditioning Tips",
  "Garage Advice",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-often-should-you-service-your-car",
    title: "How Often Should You Service Your Car?",
    description:
      "Learn how often UK drivers should service their car, what intervals manufacturers recommend, and why regular servicing protects reliability.",
    category: "Vehicle Maintenance",
    datePublished: "2025-01-15",
    dateModified: "2025-01-15",
    readingTime: 5,
    content: `Regular servicing is one of the most effective ways to keep your vehicle safe, efficient, and reliable. For most UK drivers, a full service every 12 months or 12,000 miles is a sensible baseline, though manufacturer schedules may vary.

## What happens during a service?

A typical service includes oil and filter changes, fluid level checks, brake inspection, tyre checks, and a review of wear items such as belts and wipers. Full services go deeper, covering filters, spark plugs (where applicable), and comprehensive safety checks.

## Why servicing matters

Skipping services can lead to reduced fuel economy, premature component wear, and unexpected breakdowns. A well-maintained service history also supports resale value when you come to sell your vehicle.

## When to book

If you are unsure when your next service is due, check your service book or call D & R Services on 01676 541569. We can advise based on your vehicle make, mileage, and driving habits.`,
  },
  {
    slug: "mot-checklist-for-uk-drivers",
    title: "MOT Checklist for UK Drivers",
    description:
      "A practical MOT checklist covering lights, tyres, wipers, and fluids to help UK drivers prepare before their MOT test.",
    category: "MOT Advice",
    datePublished: "2025-01-20",
    dateModified: "2025-01-20",
    readingTime: 6,
    content: `Preparing your vehicle before an MOT can reduce the risk of preventable failures. While the official MOT covers many safety items, drivers can check several areas in advance.

## Lights and indicators

Walk around your vehicle and confirm all headlights, brake lights, indicators, and number plate lights work correctly. Replace blown bulbs before your test where possible.

## Tyres and wheels

Check tread depth (minimum 1.6mm across the central three-quarters) and look for cuts, bulges, or uneven wear. Ensure tyre pressures are correct.

## Wipers and washer fluid

Wipers should clear the screen effectively without smearing. Top up washer fluid and replace worn wiper blades.

## Brakes and horn

Listen for unusual brake noises and confirm the horn works. If anything feels wrong, book a pre-MOT check at D & R Services in Arley.`,
  },
  {
    slug: "signs-your-car-needs-repairs",
    title: "Signs Your Car Needs Repairs",
    description:
      "Warning signs that your car may need repairs, from unusual noises and vibrations to dashboard warning lights.",
    category: "Vehicle Maintenance",
    datePublished: "2025-02-01",
    dateModified: "2025-02-01",
    readingTime: 5,
    content: `Ignoring early warning signs often turns minor faults into expensive repairs. Addressing issues promptly helps keep your vehicle safe and avoids breakdowns.

## Unusual noises

Grinding, knocking, or squealing can indicate brake, suspension, or engine problems. Note when the noise occurs — under braking, acceleration, or cornering — and share this with your technician.

## Dashboard warning lights

Engine management, ABS, and brake warning lights should never be ignored. Diagnostic equipment can identify the underlying fault quickly.

## Changes in handling

Pulling to one side, vibration through the steering wheel, or spongy brakes suggest alignment, tyre, or brake issues that need professional inspection.

## When to act

If you notice any of these signs, book a diagnostic appointment. Early diagnosis usually saves time and money.`,
  },
  {
    slug: "why-air-conditioning-maintenance-matters",
    title: "Why Air Conditioning Maintenance Matters",
    description:
      "Why regular air conditioning maintenance improves comfort, efficiency, and system longevity for UK drivers.",
    category: "Air Conditioning Tips",
    datePublished: "2025-02-10",
    dateModified: "2025-02-10",
    readingTime: 4,
    content: `Air conditioning is easy to overlook until it stops working on a hot day. Regular maintenance keeps the system efficient and helps prevent costly compressor failure.

## How often to service air con

Most manufacturers recommend an air con service every two years. This typically includes a refrigerant check, leak test, and system performance assessment.

## Signs of low refrigerant

Weak cooling, unusual smells, or the system cutting in and out may indicate low gas levels or a leak. Prompt regas and leak detection prevent further damage.

## Benefits of maintenance

A well-maintained system cools faster, reduces strain on the compressor, and improves cabin air quality when filters are replaced as needed.`,
  },
  {
    slug: "common-reasons-vehicles-fail-mot-tests",
    title: "Common Reasons Vehicles Fail MOT Tests",
    description:
      "The most common MOT failure items in the UK, including lights, tyres, brakes, and suspension issues.",
    category: "MOT Advice",
    datePublished: "2025-02-18",
    dateModified: "2025-02-18",
    readingTime: 6,
    content: `Understanding common MOT failure points helps drivers prepare and reduces the need for retests. DVSA data consistently shows several recurring issues.

## Lighting failures

Blown bulbs and misaligned headlights are among the most frequent MOT failures. A quick walk-around check before your appointment can catch many of these.

## Tyre condition

Insufficient tread depth, damage, or incorrect tyre type for the vehicle are common fail items. Tyres must meet the 1.6mm legal minimum.

## Brakes and suspension

Worn brake pads, discs, or corroded brake lines can fail an MOT. Suspension components such as ball joints and bushings are also checked for excessive wear.

## Emissions

Older petrol and diesel vehicles may fail on emissions if the engine is running poorly. A pre-MOT service can address many emissions-related issues.`,
  },
  {
    slug: "preparing-your-car-for-winter",
    title: "Preparing Your Car for Winter",
    description:
      "Essential winter car care tips for UK drivers, including battery checks, antifreeze, tyres, and visibility.",
    category: "Seasonal Car Care",
    datePublished: "2025-03-01",
    dateModified: "2025-03-01",
    readingTime: 5,
    content: `Winter driving places extra demands on your vehicle. A few preventative checks reduce the risk of breakdowns during cold weather.

## Battery health

Cold weather reduces battery capacity. If your battery is more than three years old or struggles to start, have it tested before winter.

## Antifreeze and coolant

Ensure coolant concentration protects against freezing. Low levels or weak antifreeze can cause engine damage.

## Tyres and visibility

Consider winter tyres for improved grip in cold conditions. Check wiper blades and washer fluid rated for low temperatures.

## Emergency kit

Keep a torch, de-icer, scraper, and warm clothing in the vehicle during winter months.`,
  },
  {
    slug: "understanding-mot-classes-explained",
    title: "Understanding MOT Classes Explained",
    description:
      "A clear guide to UK MOT classes — Class 3, 4, 5, and 7 — and which class your vehicle requires.",
    category: "MOT Advice",
    datePublished: "2025-03-12",
    dateModified: "2025-03-12",
    readingTime: 5,
    content: `MOT classes define which test applies to your vehicle type. Booking the correct class ensures your MOT certificate is valid.

## Class 4 — most common

Covers cars, private hire vehicles, ambulances, and light vans up to 3,000kg. This is the standard MOT for the majority of UK drivers.

## Class 3

For three-wheeled vehicles up to 450kg unladen weight.

## Class 5

For larger passenger vehicles with more than 12 passenger seats, excluding Class 4 vehicles.

## Class 7

For goods vehicles between 3,000kg and 3,500kg design gross weight.

## Unsure which class?

Call D & R Services with your registration and we will confirm the correct MOT class for your vehicle.`,
  },
  {
    slug: "when-to-replace-your-brake-pads",
    title: "When to Replace Your Brake Pads",
    description:
      "How to tell when brake pads need replacing, typical wear intervals, and why timely replacement matters for safety.",
    category: "Vehicle Maintenance",
    datePublished: "2025-03-20",
    dateModified: "2025-03-20",
    readingTime: 4,
    content: `Brake pads are a wear item that must be replaced periodically. Driving with worn pads reduces stopping power and can damage discs.

## Typical lifespan

Most brake pads last between 25,000 and 60,000 miles depending on driving style, vehicle weight, and pad quality. Urban driving with frequent stops wears pads faster.

## Warning signs

Squealing, grinding, longer stopping distances, or a soft brake pedal suggest worn pads or another brake fault. Grinding often means pads are fully worn and metal is contacting the disc.

## Inspection during servicing

Brake condition is checked during routine servicing and MOT tests. Replace pads before they reach the minimum thickness to protect discs and maintain safety.`,
  },
  {
    slug: "benefits-of-regular-oil-changes",
    title: "Benefits of Regular Oil Changes",
    description:
      "Why regular engine oil changes protect your engine, improve efficiency, and extend vehicle life.",
    category: "Vehicle Maintenance",
    datePublished: "2025-04-02",
    dateModified: "2025-04-02",
    readingTime: 4,
    content: `Engine oil lubricates moving parts, reduces friction, and helps manage engine temperature. Over time, oil degrades and becomes less effective.

## What happens when oil is old

Old oil accumulates contaminants and loses viscosity. This increases wear on engine components and can lead to sludge buildup.

## Recommended intervals

Follow your manufacturer service schedule, typically every 12 months or 10,000–12,000 miles. Some modern engines use longer-life oils with extended intervals.

## Using the correct oil

Always use the grade specified in your handbook. Incorrect oil can affect performance and may void warranty coverage on newer vehicles.`,
  },
  {
    slug: "how-to-choose-a-trusted-local-garage",
    title: "How to Choose a Trusted Local Garage",
    description:
      "Practical advice for choosing a reliable local garage in Arley and Warwickshire for MOTs, servicing, and repairs.",
    category: "Garage Advice",
    datePublished: "2025-04-15",
    dateModified: "2025-04-15",
    readingTime: 5,
    content: `Choosing the right garage affects cost, quality, and peace of mind. A trustworthy local garage should be transparent, qualified, and easy to communicate with.

## Look for clear pricing

A good garage explains costs before work begins and provides itemised invoices. Avoid vague estimates with no breakdown.

## Check qualifications and equipment

MOT testing requires DVSA approval. Servicing and diagnostics benefit from trained technicians and up-to-date equipment.

## Read verified reviews

Look for consistent feedback about honesty, communication, and workmanship. Personal recommendations from local drivers are also valuable.

## Visit the workshop

A clean, organised workshop and friendly staff are positive signs. D & R Services welcomes enquiries — call 01676 541569 or visit us in Arley.`,
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getPostsByCategory(category: BlogCategory) {
  return blogPosts.filter((post) => post.category === category);
}
