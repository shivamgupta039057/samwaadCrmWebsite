"use client";
import { useState, useEffect } from "react";
import { useEnquiry } from "./SiteShell";
import { Icon } from "./Icon";
import { allIds, products, packs, type ProductId } from "./catalog";

export default function Pricing() {
  const [selected, setSelected] = useState<ProductId[]>(allIds);
  const [pack, setPack] = useState(0);
  const enquire = useEnquiry();
  const extension = selected.includes("extension");
  const credits = packs[pack];
  const full = selected.length === 3;
  const creditsOnly = extension && selected.length === 1;
  useEffect(() => {
    const update = () => {
      const [selection, tier] = window.location.hash.slice(1).split("~");
      const ids = allIds.filter((id) => selection.split("+").includes(id));
      setSelected(selection === "none" ? [] : ids.length ? ids : allIds);
      const index = packs.findIndex((p) => p.name.toLowerCase() === tier);
      setPack(index < 0 ? 0 : index);
    };
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  function choose(ids: ProductId[], nextPack = pack) {
    setSelected(ids);
    setPack(nextPack);
    // Preserve a bookmarked bundle without storing any customer's contact details.
    const selection = allIds.filter((id) => ids.includes(id)).join("+") || "none";
    const tier = ids.includes("extension") && nextPack > 0 ? "~" + packs[nextPack].name.toLowerCase() : "";
    const hash = ids.length === allIds.length && !tier ? "" : "#" + selection + tier;
    window.history.replaceState(null, "", window.location.pathname + window.location.search + hash);
  }
  return (
    <main id="main" className="pricing-page">
      <section className="shell">
        <div className="pricing-heading">
          <span className="kicker">
            <Icon name="layers" size={18} />
            Plans &amp; pricing
          </span>
          <h1>
            Choose your <span>Samvaad plan</span>
          </h1>
          <p>Select one product or build a bundle for your counselling team.</p>
        </div>
        <div className="plans-heading">
          <h2>Choose products</h2>
          <button onClick={() => choose(full ? [] : allIds)}>
            {full ? "Clear selection" : "Select complete suite"}
          </button>
        </div>
        <div className="plan-grid">
          {products.map((p) => {
            const checked = selected.includes(p.id);
            return (
              <label className={"plan " + (checked ? "selected " : "") + p.id} key={p.id}>
                <input
                  type="checkbox"
                  aria-label={p.name}
                  checked={checked}
                  onChange={() => choose(checked ? selected.filter((i) => i !== p.id) : [...selected, p.id])}
                />
                <span className={"icon-tile " + p.id}>
                  <Icon name={p.icon} size={26} />
                </span>
                <strong>{p.name}</strong>
                <span className="plan-sub">{p.summary}</span>
                <span className="plan-rate">
                  {p.id === "extension" ? (
                    <>
                      From {packs[0].price} <small>/ {packs[0].credits} credits</small>
                    </>
                  ) : (
                    "Custom quote"
                  )}
                </span>
                <span className="plan-features">
                  {p.features.map((item) => (
                    <span key={item}>
                      <Icon name="check" size={18} />
                      {item}
                    </span>
                  ))}
                </span>
              </label>
            );
          })}
        </div>
        {extension && (
          <fieldset className="credit-packs">
            <legend>Extension credit pack</legend>
            <p>Pay as you upload. No monthly subscription required.</p>
            <div>
              {packs.map((p, i) => (
                <label key={p.name} className={pack === i ? "selected" : ""}>
                  <input
                    name="credits"
                    type="radio"
                    checked={i === pack}
                    onChange={() => choose(selected, i)}
                  />
                  <span>
                    <b>{p.name}</b>
                    <small>{p.credits} credits</small>
                  </span>
                  <strong>{p.price}</strong>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        <div className="plan-summary">
          <div aria-live="polite">
            <h2>
              {full
                ? "Complete suite"
                : selected.length
                  ? products
                      .filter((p) => selected.includes(p.id))
                      .map((p) => p.short)
                      .join(" + ")
                  : "No products selected"}
            </h2>
            <p>
              {!selected.length
                ? "Select a product above to request pricing."
                : creditsOnly
                  ? credits.price + " for " + credits.credits + " prepaid upload credits."
                  : extension
                    ? "Custom team quote plus " +
                      credits.price +
                      " for " +
                      credits.credits +
                      " extension credits."
                    : "Get a custom quote based on your team size and support needs."}
            </p>
          </div>
          <button
            className="button"
            disabled={!selected.length}
            onClick={() =>
              enquire({
                kind: "quote",
                ids: selected,
                pack: extension
                  ? credits.name + " · " + credits.credits + " credits · " + credits.price
                  : undefined,
              })
            }
          >
            {creditsOnly ? "Request credit pack" : "Request a quote"}
          </button>
        </div>
        <div className="pricing-help">
          <p>Want to see how the products work together?</p>
          <button
            className="text-link"
            onClick={() => enquire({ kind: "demo", ids: selected.length ? selected : allIds })}
          >
            Book a free demo
          </button>
        </div>
      </section>
    </main>
  );
}
