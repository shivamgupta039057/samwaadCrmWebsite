"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type FormEvent,
} from "react";
import { Icon } from "./Icon";
import { allIds, contact, products, type ProductId } from "./catalog";

type Enquiry = { kind: "demo" | "quote"; ids?: ProductId[]; orderLines?: string[] };
const EnquiryContext = createContext<(options: Enquiry) => void>(() => {});
export const useEnquiry = () => useContext(EnquiryContext);

export function Brand() {
  return (
    <Image className="brand" src="/samvaad-crm-logo.png" alt="SamvaadCRM" width={720} height={130} priority />
  );
}

function EnquiryDialog({ request, close }: { request: Enquiry; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [ids, setIds] = useState(request.ids ?? allIds);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const demo = request.kind === "demo";
  const title = demo ? "Book a free demo" : "Request a quote";
  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      modal.close();
    };
  }, []);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ids.length) return;
    const data = new FormData(e.currentTarget);
    const list = products.filter((p) => ids.includes(p.id)).map((p) => p.name);
    const text = [
      "Hello Samvaad team,",
      "",
      request.orderLines
        ? ["Please send me a quote for the following order.", ...request.orderLines].join("\n")
        : "I'd like " + (demo ? "a demo of " : "a quote for ") + list.join(", ") + ".",
      "",
      "Name: " + String(data.get("name")).trim(),
      "Email: " + data.get("email"),
      data.get("phone") ? "Phone: " + data.get("phone") : "",
      data.get("details") ? String(data.get("details")).trim() : "",
    ]
      .filter((s, i) => s || i === 1 || i === 3)
      .join("\n");
    setDraft(text);
  }
  return (
    <dialog
      ref={dialog}
      className="enquiry"
      aria-labelledby="enquiry-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="enquiry-body">
        <button type="button" className="icon-button close-dialog" onClick={close} aria-label="Close dialog">
          <Icon name="close" />
        </button>
        <div className="icon-tile">
          <Icon name={demo ? "calendar" : "mail"} size={24} />
        </div>
        <h2 id="enquiry-title">{draft ? "Review your email" : title}</h2>
        <div hidden={!!draft}>
          <p>
            {request.orderLines ? "Enter your contact details." : "Choose what you’re interested in."} You’ll
            review the request before sending it from your email app.
          </p>
          <form onSubmit={prepare}>
            <div className="field-row">
              <label>
                Full name
                <input
                  name="name"
                  autoComplete="name"
                  maxLength={75}
                  required
                  pattern=".*\S.*"
                  placeholder="Your name"
                />
              </label>
              <label>
                Work email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  maxLength={120}
                  required
                  placeholder="you@company.in"
                />
              </label>
            </div>
            <label>
              Phone <span>(optional)</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={20}
                pattern="[+]?[0-9][0-9 \-]{5,18}[0-9]"
                placeholder="+91"
              />
            </label>
            <fieldset>
              <legend>Products</legend>
              {request.orderLines
                ? request.orderLines.map((line) => (
                    <p className="buy-quote" key={line}>
                      {line}
                    </p>
                  ))
                : products.map((p) => (
                    <label className="interest" key={p.id}>
                      <input
                        type="checkbox"
                        checked={ids.includes(p.id)}
                        onChange={() =>
                          setIds(ids.includes(p.id) ? ids.filter((i) => i !== p.id) : [...ids, p.id])
                        }
                      />
                      {p.name}
                    </label>
                  ))}
            </fieldset>
            <label>
              {demo ? "Preferred demo time" : "Team size or requirements"} <span>(optional)</span>
              <input
                name="details"
                maxLength={250}
                placeholder={demo ? "e.g. Weekday mornings, IST" : "e.g. Five counsellors in two offices"}
              />
            </label>
            <button className="button primary" disabled={!ids.length}>
              {ids.length ? "Review email" : "Choose a product"}
            </button>
          </form>
        </div>
        {draft && (
          <div className="email-review">
            <p>
              Send this request to <b>{contact}</b> from your email app. You can also copy the details.
            </p>
            <pre>{draft}</pre>
            <a
              autoFocus
              className="button primary"
              href={
                "mailto:" +
                contact +
                "?subject=" +
                encodeURIComponent("SamvaadCRM – " + title) +
                "&body=" +
                encodeURIComponent(draft)
              }
            >
              <Icon name="mail" />
              Open email app
            </a>
            <div className="review-actions">
              <button
                type="button"
                onClick={() => {
                  setDraft("");
                  setCopied(false);
                }}
              >
                Edit request
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText("To: " + contact + "\n" + draft);
                    setCopied(true);
                  } catch {
                    const range = document.createRange();
                    range.selectNodeContents(dialog.current!.querySelector("pre")!);
                    window.getSelection()?.removeAllRanges();
                    window.getSelection()?.addRange(range);
                  }
                }}
              >
                <Icon name={copied ? "check" : "copy"} size={16} />
                {copied ? "Copied" : "Copy details"}
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

function Header() {
  const path = usePathname();
  const demo = useEnquiry();
  const [dropdown, setDropdown] = useState(false);
  const [mobile, setMobile] = useState(false);
  const header = useRef<HTMLElement>(null);
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SITES_PREVIEW === "1") return;
    const ctrl = new AbortController();
    fetch("/api/account", { cache: "no-store", signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => setSignedIn(Boolean(data?.user)))
      .catch(() => {});
    return () => ctrl.abort();
  }, [path]);
  const hide = () => {
    setDropdown(false);
    setMobile(false);
  };
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) hide();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") hide();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  return (
    <header className={"site-header" + (path === "/" ? " banner-header" : "")} ref={header}>
      <div className="shell nav-row">
        <a href="/#main" onClick={hide} aria-label="SamvaadCRM home">
          <Brand />
        </a>
        <nav className={"nav-links" + (mobile ? " visible" : "")} aria-label="Main navigation" id="main-nav">
          <a className={path === "/" ? "active" : ""} href="/#main" onClick={hide}>
            Home
          </a>
          <div
            className="nav-products"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setDropdown(false);
            }}
          >
            <button
              type="button"
              aria-expanded={dropdown}
              aria-controls="product-links"
              className={products.some((p) => path.startsWith("/" + p.id)) ? "active" : ""}
              onClick={() => setDropdown(!dropdown)}
            >
              Products <Icon name="down" size={15} />
            </button>
            {dropdown && (
              <div className="nav-menu" id="product-links">
                {products.map((p) => (
                  <a key={p.id} href={"/" + p.id + "/"} onClick={hide}>
                    <span className={"icon-tile " + p.id}>
                      <Icon name={p.icon} />
                    </span>
                    <span>
                      <b>{p.name}</b>
                      <small>{p.summary}</small>
                    </span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a
            href="/integrations/"
            className={path.startsWith("/integrations") ? "active" : ""}
            onClick={hide}
          >
            Integrations
          </a>
          <Link className={path.startsWith("/pricing") ? "active" : ""} href="/pricing/" onClick={hide}>
            Pricing
          </Link>
          <a href="/faqs/" className={path.startsWith("/faqs") ? "active" : ""} onClick={hide}>
            FAQs
          </a>
          {path === "/" && !signedIn && (
            <>
              <a className="compact-access" href="/login/" onClick={hide}>
                Log in
              </a>
              <a className="compact-access" href="/signup/" onClick={hide}>
                Sign up
              </a>
            </>
          )}
        </nav>
        <div className="nav-actions">
          {path === "/" && !signedIn ? (
            <button
              className="button primary book-top"
              onClick={() => {
                hide();
                demo({ kind: "demo" });
              }}
            >
              <Icon name="calendar" size={17} />
              Book a free demo
            </button>
          ) : signedIn ? (
            <a href="/account/" className="button primary" onClick={hide}>
              My account
            </a>
          ) : (
            <>
              <a className="login-link" href="/login/" onClick={hide}>
                Log in
              </a>
              <a className="button primary" href="/signup/" onClick={hide}>
                Sign up
              </a>
            </>
          )}
          <button
            className="icon-button menu-toggle"
            aria-expanded={mobile}
            aria-controls="main-nav"
            aria-label={mobile ? "Close menu" : "Open menu"}
            onClick={() => {
              setMobile(!mobile);
              setDropdown(false);
            }}
          >
            <Icon name={mobile ? "close" : "menu"} size={25} />
          </button>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const open = useEnquiry();
  return (
    <footer>
      <div className="shell">
        <div className="footer-top">
          <div>
            <a href="/#main">
              <Brand />
            </a>
            <p>CRM, college data and choice filling for NEET counselling teams.</p>
          </div>
          <div>
            <h3>Products</h3>
            {products.map((p) => (
              <a key={p.id} href={"/" + p.id + "/"}>
                {p.name}
              </a>
            ))}
          </div>
          <div>
            <h3>Explore</h3>
            <a href="/integrations/">Integrations</a>
            <Link href="/pricing/">Pricing</Link>
            <a href="/faqs/">FAQs</a>
            <a href="/#reviews">Reviews</a>
            <a href="/login/">Log in</a>
            <a href="/signup/">Sign up</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={"mailto:" + contact}>{contact}</a>
            <button onClick={() => open({ kind: "demo" })}>Book a demo</button>
            <button onClick={() => open({ kind: "quote" })}>Request a quote</button>
          </div>
        </div>
        <div className="footer-end">
          <span>© 2026 SamvaadCRM</span>
          <span>SamvaadCRM is an independent platform and is not affiliated with MCC.</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<Enquiry | null>(null);
  return (
    <EnquiryContext.Provider value={setRequest}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      {children}
      <Footer />
      {request && <EnquiryDialog request={request} close={() => setRequest(null)} />}
    </EnquiryContext.Provider>
  );
}
