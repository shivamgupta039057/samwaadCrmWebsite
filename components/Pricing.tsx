"use client";
import { useEffect, useState } from "react";
import { useEnquiry } from "./SiteShell";
import { Icon } from "./Icon";
import { allIds, products, packs, type ProductId } from "./catalog";

const money = (amount: number) => "₹" + amount.toLocaleString("en-IN");
const annualPrice = 19999;
const defaults = { ids: [] as ProductId[], bundle: false, months: 3, users: 1, pack: 0 };
type Order = typeof defaults;

function readOrder(): Order {
  const [path, query] = location.hash.slice(1).split("?");
  const [selection, tier] = path.split("~");
  const params = new URLSearchParams(query);
  const users = Number(params.get("users"));
  return {
    ids: allIds.filter((id) => selection.split("+").includes(id)),
    bundle: params.has("bundle"),
    months: params.get("months") === "6" ? 6 : 3,
    users: Number.isInteger(users) && users >= 1 && users <= 9999 ? users : 1,
    pack: Math.max(
      0,
      packs.findIndex((p) => p.name.toLowerCase() === tier),
    ),
  };
}

function orderHash(order: Order) {
  const { ids, bundle, months, users, pack } = order;
  if (!ids.length) return "";
  const params = new URLSearchParams();
  if (ids.includes("crm")) {
    if (bundle) params.set("bundle", "1");
    if (users !== 1) params.set("users", String(users));
    if (months !== 3) params.set("months", String(months));
  }
  const tier = ids.includes("extension") && pack ? "~" + packs[pack].name.toLowerCase() : "";
  return "#" + ids.join("+") + tier + (params.size ? "?" + params : "");
}

export default function Pricing() {
  const enquire = useEnquiry();
  const [order, setOrder] = useState(defaults);
  const { ids, bundle, months, users, pack } = order;
  useEffect(() => {
    const sync = () => setOrder(readOrder());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function update(change: Partial<Order>) {
    const next = { ...order, ...change };
    setOrder(next);
    history.replaceState(history.state, "", location.pathname + location.search + orderHash(next));
  }
  function toggle(id: ProductId) {
    update({ ids: allIds.filter((key) => (key === id ? !ids.includes(key) : ids.includes(key))) });
  }
  const rate = bundle ? 599 : 499;
  const creditPack = packs[pack];
  const hasBundle = ids.includes("crm") && bundle;
  const starting = ids.includes("software");
  const costs = {
    crm: rate * users * months,
    software: annualPrice,
    extension: Number(creditPack.price.replace(/[^0-9]/g, "")),
  };
  const details = {
    crm:
      (bundle ? "CRM + extension (10 credits included)" : "CRM only") +
      " · " +
      money(rate) +
      " × " +
      users +
      (users === 1 ? " user" : " users") +
      " × " +
      months +
      " months",
    software: "Yearly licence",
    extension: creditPack.name + " · " + creditPack.credits + " prepaid credits",
  };
  const total = ids.reduce((sum, id) => sum + costs[id], 0);
  const lines = products.filter((p) => ids.includes(p.id));
  const quote = lines.map(
    ({ id, name }) =>
      name + " — " + details[id] + " — " + (id === "software" ? "from " : "") + money(costs[id]),
  );
  const totalLabel = (starting ? "From " : "") + money(total);
  return (
    <main id="main" className="pricing-page">
      <section className="shell">
        <div className="pricing-heading">
          <h1>Plans &amp; pricing</h1>
          <p>Choose one product or combine all three. Your estimate updates as you go.</p>
        </div>
        <div className="buy-layout">
          <div className="buy-products">
            {products.map(({ id, name, summary, icon }) => {
              const added = ids.includes(id);
              return (
                <article key={id} className={"buy-card" + (added ? " is-added" : "")}>
                  <div className="buy-head">
                    <span className={"icon-tile " + id}>
                      <Icon name={icon} size={24} />
                    </span>
                    <div>
                      <h2>{name}</h2>
                      <p>{summary}</p>
                    </div>
                    <button
                      className="buy-add"
                      aria-label={(added ? "Remove " : "Add ") + name}
                      onClick={() => toggle(id)}
                    >
                      <Icon name={added ? "check" : "add"} size={17} />
                      {added ? "Added" : "Add"}
                    </button>
                  </div>
                  {id === "crm" && (
                    <>
                      <div className="buy-options" role="group" aria-label="CRM plan">
                        {[false, true].map((extra) => (
                          <button
                            key={String(extra)}
                            aria-pressed={bundle === extra}
                            onClick={() => update({ bundle: extra })}
                          >
                            <b>{extra ? "CRM + Extension" : "CRM only"}</b>
                            <span>
                              <strong>{money(extra ? 599 : 499)}</strong> / user / month
                            </span>
                            <small>{extra ? "10 credits included" : "Without extension"}</small>
                          </button>
                        ))}
                      </div>
                      <div className="buy-controls">
                        <div className="buy-terms" role="group" aria-label="CRM billing period">
                          {[3, 6].map((term) => (
                            <button
                              key={term}
                              aria-pressed={months === term}
                              onClick={() => update({ months: term })}
                            >
                              {term === 3 ? "Quarterly" : "Half-yearly"}
                            </button>
                          ))}
                        </div>
                        <label>
                          Users{" "}
                          <input
                            type="number"
                            min="1"
                            max="9999"
                            value={users}
                            onChange={(e) =>
                              update({
                                users: Math.max(1, Math.min(9999, Math.floor(Number(e.target.value)))),
                              })
                            }
                          />
                        </label>
                        <b>
                          {money(costs.crm)} <small>/ {months} months</small>
                        </b>
                      </div>
                    </>
                  )}
                  {id === "software" && (
                    <div className="buy-year">
                      From <strong>{money(annualPrice)}</strong> / year
                    </div>
                  )}
                  {id === "extension" && (
                    <>
                      <div className="buy-options packs" role="group" aria-label="Prepaid credit pack">
                        {packs.map((p, i) => (
                          <button key={p.name} aria-pressed={pack === i} onClick={() => update({ pack: i })}>
                            <b>{p.credits} credits</b>
                            <strong>{p.price}</strong>
                          </button>
                        ))}
                      </div>
                      <p>
                        {hasBundle
                          ? "Your CRM plan includes 10 credits. Add a pack only if you need more. "
                          : "Prepaid, no subscription. "}
                        Each new roll number uses one credit per exam.
                      </p>
                    </>
                  )}
                </article>
              );
            })}
            {!!ids.length && (
              <button className="buy-jump" onClick={() => document.getElementById("order-summary")?.focus()}>
                View summary · {totalLabel}
              </button>
            )}
          </div>
          <aside id="order-summary" tabIndex={-1} className="buy-card">
            <div className="buy-summary-head">
              <h2>Order summary</h2>
              {!!ids.length && <button onClick={() => update(defaults)}>Clear all</button>}
            </div>
            <div aria-live="polite">
              {!ids.length && (
                <div className="buy-empty">
                  <svg
                    width="62"
                    height="62"
                    viewBox="0 0 48 48"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 7h6l6 24h22l5-17H12" />
                    <circle cx="19" cy="39" r="3" />
                    <circle cx="35" cy="39" r="3" />
                  </svg>
                  <b>Your cart is empty</b>
                  <p>Add a product to see your total.</p>
                </div>
              )}
              {lines.map(({ id, name }) => (
                <div key={id} className="buy-line">
                  <div>
                    <b>{name}</b>
                    <p>{details[id]}</p>
                  </div>
                  <b>
                    {id === "software" ? "From " : ""}
                    {money(costs[id])}
                  </b>
                  <button aria-label={"Remove " + name + " from summary"} onClick={() => toggle(id)}>
                    <Icon name="close" size={18} />
                  </button>
                </div>
              ))}
              {hasBundle && (
                <p className="buy-balance">
                  Extension credits <b>{10 + (ids.includes("extension") ? creditPack.credits : 0)} total</b>
                </p>
              )}
              <div className="buy-total">
                <b>Estimated total</b>
                <strong>{totalLabel}</strong>
              </div>
            </div>
            <button
              className="button primary"
              disabled={!ids.length}
              onClick={() =>
                enquire({ kind: "quote", ids, orderLines: [...quote, "Estimated total — " + totalLabel] })
              }
            >
              Request a quote
            </button>
            <p>Review your request before sending it by email. No payment is taken here.</p>
            <button
              className="buy-demo"
              onClick={() => enquire({ kind: "demo", ids: ids.length ? ids : allIds })}
            >
              Book a free demo
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
}
