"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./Reviews.module.css";

type Review = {
  name: string;
  role: string;
  quote: string;
  rating: number;
  photo?: string;
  video?: string;
};

// Add consented customer stories here. Samples disappear once a story is added.
const approvedReviews: Review[] = [];
const samples: Review[] = [
  {
    name: "Nisha Rao",
    role: "Admissions counsellor",
    quote:
      "When a student asks for a callback on WhatsApp, I can see it in my call list.",
    rating: 5,
  },
  {
    name: "Arjun Mehta",
    role: "Counselling team lead",
    quote:
      "I can see who’s following up on each Facebook enquiry before our morning meeting.",
    rating: 5,
  },
  {
    name: "Karan Shah",
    role: "NEET counsellor",
    quote:
      "I can compare closing ranks across rounds while the family is on the call.",
    rating: 5,
  },
  {
    name: "Meera Iyer",
    role: "Admissions coordinator",
    quote:
      "We review the order of college choices together before filling them in.",
    rating: 5,
  },
];
const preview = !approvedReviews.length;
const reviews = preview ? samples : approvedReviews;
const compact = () => window.matchMedia("(max-width: 960px)");
function subscribe(update: () => void) {
  const query = compact();
  query.addEventListener("change", update);
  return () => query.removeEventListener("change", update);
}

export default function Reviews() {
  const single = useSyncExternalStore(
    subscribe,
    () => compact().matches,
    () => false,
  );
  const [index, setIndex] = useState(0);
  const size = single ? 1 : 2;
  const pages = Math.ceil(reviews.length / size);
  const page = Math.floor(index / size);
  const start = page * size;
  const go = (n: number) => setIndex(((n + pages) % pages) * size);
  return (
    <section
      id="reviews"
      aria-labelledby="testimonial-heading"
      aria-roledescription="carousel"
      className={styles.panel}
    >
      <h2 id="testimonial-heading">Testimonials</h2>
      <p>
        {preview
          ? "Sample reviews with illustrative portraits"
          : "What our users say"}
      </p>
      <div className={styles.track}>
        {pages > 1 && (
          <button
            className={styles.arrow}
            aria-label="Previous testimonials"
            onClick={() => go(page - 1)}
          >
            ‹
          </button>
        )}
        <div className={styles.cards} aria-live="polite" aria-atomic="true">
          {reviews
            .slice(start, start + size)
            .map(({ name, role, quote, rating, photo, video }, i) => {
              const position = [
                "left top",
                "right top",
                "left bottom",
                "right bottom",
              ][start + i];
              const portrait = (
                <span
                  aria-hidden="true"
                  className={styles.photo}
                  style={
                    preview
                      ? { backgroundPosition: position }
                      : {
                          backgroundImage: photo
                            ? 'url("' + photo + '")'
                            : "none",
                          backgroundSize: "cover",
                        }
                  }
                >
                  {!preview && !photo && name.charAt(0)}
                </span>
              );
              return (
                <figure key={name}>
                  {video ? (
                    <a
                      href={video}
                      aria-label={"Watch " + name + "’s testimonial"}
                    >
                      {portrait}
                      <span className={styles.play}>▶</span>
                    </a>
                  ) : (
                    portrait
                  )}
                  <blockquote>“{quote}”</blockquote>
                  <figcaption>
                    <strong>{name}</strong>
                    {role}
                    <span
                      role="img"
                      aria-label={rating + " out of 5 stars"}
                      className={styles.stars}
                    >
                      {"★".repeat(rating)}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
        </div>
        {pages > 1 && (
          <button
            className={styles.arrow}
            aria-label="Next testimonials"
            onClick={() => go(page + 1)}
          >
            ›
          </button>
        )}
      </div>
      {pages > 1 && (
        <div className={styles.dots}>
          {Array.from({ length: pages }, (_, n) => (
            <button
              key={n}
              aria-label={"Show testimonial page " + (n + 1)}
              aria-current={page === n ? "page" : undefined}
              onClick={() => go(n)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
