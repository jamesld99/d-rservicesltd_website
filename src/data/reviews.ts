export type Review = {
  id: string;
  author: string;
  rating: number;
  content: string;
  datePublished: string;
  source: string;
  sourceUrl: string;
};

/**
 * Verified customer reviews only — sourced from public review platforms.
 * Add Google reviews here as they are collected; do not fabricate entries.
 */
export const reviews: Review[] = [
  {
    id: "sarah-shepherd-2019",
    author: "Sarah Shepherd",
    rating: 5,
    content:
      "As always D&R always go the extra mile! Rang in the morning with a problem with my car, advised to bring it in later in the day for someone to look at it. Better than that, they actually fixed it while I waited! Always professional and I recommend to everyone if they ever ask for a good garage. Friends and family now use this garage too.",
    datePublished: "2019-10-22",
    source: "Honest John Good Garage Guide",
    sourceUrl:
      "https://good-garage-guide.honestjohn.co.uk/garages/d/d-r-services/",
  },
];

export const reviewHighlights = [
  "Honest service and professional staff",
  "Great customer service",
  "Itemised invoice",
  "Repairs completed while customer waited",
];
