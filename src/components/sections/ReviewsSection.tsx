"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { Card, CardContent } from "@/components/ui/card";

export function ReviewsSection() {
  return (
    <section aria-labelledby="reviews-heading" className="py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 max-w-2xl">
          <h2 id="reviews-heading" className="text-3xl font-bold text-brand-900">
            Customer Reviews
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            Verified reviews from customers who have used D & R Services. We only display
            genuine feedback from public review platforms.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="mb-3 flex items-center gap-1" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="flex-1 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.content}&rdquo;
                  </blockquote>
                  <footer className="mt-4 border-t border-slate-100 pt-4 text-sm">
                    <cite className="not-italic font-semibold text-brand-900">
                      {review.author}
                    </cite>
                    <p className="text-slate-500">
                      Source:{" "}
                      <a
                        href={review.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-700 hover:underline"
                      >
                        {review.source}
                      </a>
                    </p>
                  </footer>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
