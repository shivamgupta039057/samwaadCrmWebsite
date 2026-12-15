"use client";

import { useState, type FormEvent } from "react";
import { products, contact } from "./catalog";
import { Icon } from "./Icon";

// Publish only reviews for which the team has permission to show the attribution.
const approvedReviews: { name: string; role: string; rating: number; review: string }[] = [];
const words = ["Choose a rating", "Poor", "Fair", "Good", "Very good", "Excellent"];
function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="31" height="31" aria-hidden="true">
      <path
        d="M12 2.3l3.1 6.2 6.8 1-5 4.9 1.2 6.9-6.1-3.25-6.1 3.25 1.2-6.9-5-4.9 6.8-1z"
        stroke={filled ? "#d99000" : "#91a1b4"}
        strokeWidth="1.45"
        strokeLinejoin="round"
        fill={filled ? "#ffbb35" : "#f5f8fc"}
      />
    </svg>
  );
}
export default function Reviews() {
  const [rating, rate] = useState(0);
  const [hover, point] = useState(0);
  const [product, choose] = useState<string>(products[0].name);
  const [comment, write] = useState("");
  const [preview, show] = useState(false);
  const [copied, copy] = useState(false);
  const [note, setNote] = useState("");
  const draft = [product, rating + " out of 5 stars", "", comment.trim()].join("\n");
  function prepare(e: FormEvent) {
    e.preventDefault();
    if (rating && comment.trim()) {
      show(true);
      copy(false);
      setNote("");
    }
  }
  return (
    <section className="reviews-area" id="reviews">
      <div className="shell detail-split">
        <div className="detail-copy">
          <span className="overline">Product reviews</span>
          <h2>How did Samvaad work for your team?</h2>
          <p>
            Tell us about a follow-up, a college comparison or a choice list you worked on. What helped, and
            what could we improve?
          </p>
          <p className="review-note">
            <Icon name="mail" size={20} />
            Your review goes to the Samvaad team. We’ll ask before publishing it.
          </p>
          {approvedReviews.map((item) => (
            <figure className="approved-review" key={item.name}>
              <div aria-label={item.rating + " out of 5"}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} filled={n <= item.rating} />
                ))}
              </div>
              <blockquote>{item.review}</blockquote>
              <figcaption>
                {item.name} · {item.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <form className="product-window rating-form" onSubmit={prepare}>
          <h3>{preview ? "Review your feedback" : "Write a review"}</h3>
          {preview ? (
            <>
              <p className="review-draft">{draft}</p>
              <p>Send your review to {contact} from your email app.</p>
              <a
                className="button primary"
                href={
                  "mailto:" +
                  contact +
                  "?subject=" +
                  encodeURIComponent("Product review — " + product) +
                  "&body=" +
                  encodeURIComponent(draft)
                }
              >
                Open email app
              </a>
              <div className="review-actions">
                <button type="button" onClick={() => show(false)}>
                  Edit review
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(draft);
                      copy(true);
                    } catch {
                      setNote("Select the text above to copy your review.");
                    }
                  }}
                >
                  <Icon name="copy" size={16} />
                  {copied ? "Copied" : "Copy review"}
                </button>
              </div>
              <span role="status">{note}</span>
            </>
          ) : (
            <>
              <label>
                Product
                <select value={product} onChange={(e) => choose(e.target.value)}>
                  {products.map((p) => (
                    <option key={p.id}>{p.name}</option>
                  ))}
                </select>
              </label>
              <fieldset>
                <legend>Your rating</legend>
                <div className="rating-stars" onMouseLeave={() => point(0)}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => rate(n)}
                      aria-pressed={rating === n}
                      aria-label={n + (n === 1 ? " star" : " stars")}
                      onMouseEnter={() => point(n)}
                    >
                      <Star filled={n <= (hover || rating)} />
                    </button>
                  ))}
                  <span aria-live="polite">{words[hover || rating]}</span>
                </div>
              </fieldset>
              <label>
                Your review
                <textarea
                  value={comment}
                  onChange={(e) => write(e.target.value)}
                  placeholder="Share your experience without including student details."
                  required
                  maxLength={600}
                  rows={3}
                />
              </label>
              <button type="submit" className="button primary" disabled={!rating || !comment.trim()}>
                Preview review
              </button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}
