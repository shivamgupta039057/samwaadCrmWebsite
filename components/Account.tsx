"use client";
import { useEffect, useState, type FormEvent } from "react";
import { products } from "./catalog";
import { Icon } from "./Icon";
import { useEnquiry } from "./SiteShell";

const hosted = process.env.NEXT_PUBLIC_SITES_PREVIEW === "1";
type User = { name: string; organisation: string; email: string; product: string };
const startPath = "/signin-with-chatgpt?return_to=" + encodeURIComponent("/account/");
const endPath = "/signout-with-chatgpt?return_to=" + encodeURIComponent("/");
async function requestAccount(body?: Record<string, string>) {
  const response = await fetch(
    "/api/account",
    body
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : { cache: "no-store" },
  );
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("Account service unavailable. Please try again.");
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Please try again.");
  return result.user as User | null;
}

function AuthForm({ signup }: { signup: boolean }) {
  const [showPassword, show] = useState(false);
  const [busy, wait] = useState(false);
  const [error, fail] = useState("");
  const [product, select] = useState("crm");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy || hosted) return;
    const fields = new FormData(e.currentTarget);
    const get = (name: string) => String(fields.get(name) ?? "");
    fail("");
    wait(true);
    try {
      await requestAccount({
        action: signup ? "signup" : "login",
        name: get("name"),
        email: get("email"),
        password: get("password"),
        organisation: get("organisation"),
        product,
      });
      window.location.assign("/account/");
    } catch (err) {
      fail(err instanceof Error ? err.message : "Please try again.");
      wait(false);
    }
  }
  return (
    <main className="account-screen" id="main">
      <div className="shell account-frame">
        <aside className="account-art">
          <div>
            <span className="overline">SamvaadCRM</span>
            <h2>
              {signup ? "One team, every counselling round." : "From first enquiry to final admission."}
            </h2>
            <p>
              {signup
                ? "Explore student follow-ups, college research and choice filling with your team."
                : "Keep your counselling tools together, from the first call to the final choice list."}
            </p>
          </div>
        </aside>
        <div className="auth-box">
          <h1>{signup ? "Create your account" : "Welcome back"}</h1>
          <p>
            {hosted
              ? signup
                ? "Choose a product for your private preview. Your ChatGPT account provides access."
                : "Use your ChatGPT account to open this private preview."
              : signup
                ? "Set up your Samvaad website profile and choose a product to explore."
                : "Log in to your Samvaad website account."}
          </p>
          <form className="account-fields" onSubmit={submit}>
            {!hosted && (
              <>
                {signup && (
                  <>
                    <label>
                      Full name
                      <input
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={120}
                        pattern=".*\S.*"
                        placeholder="Your full name"
                      />
                    </label>
                    <label>
                      Organisation
                      <input
                        name="organisation"
                        autoComplete="organization"
                        required
                        maxLength={120}
                        pattern=".*\S.*"
                        placeholder="Your team or consultancy"
                      />
                    </label>
                  </>
                )}
                <label>
                  Work email
                  <input
                    type="email"
                    required
                    name="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@company.in"
                  />
                </label>
                <label>
                  Password
                  <span className="pass-area">
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      maxLength={128}
                      autoComplete={signup ? "new-password" : "current-password"}
                      placeholder={signup ? "At least 8 characters" : "Enter your password"}
                    />
                    <button
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => show(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </span>
                </label>
              </>
            )}
            {signup && (
              <label>
                Product to explore
                <select value={product} onChange={(e) => select(e.target.value)}>
                  {products.map((p) => (
                    <option value={p.id} key={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {error && (
              <p className="auth-error" role="alert">
                {error}
              </p>
            )}
            {hosted ? (
              <a
                href={startPath}
                target="_top"
                className="button primary"
                onClick={() => {
                  if (signup)
                    try {
                      localStorage.setItem("samvaad-product", product);
                    } catch {}
                }}
              >
                Continue with ChatGPT
              </a>
            ) : (
              <button className="button primary" type="submit" disabled={busy}>
                {busy ? "Please wait…" : signup ? "Create account" : "Log in"}
              </button>
            )}
          </form>
          <p className="switch-login">
            {signup ? "Already have an account?" : "New to Samvaad?"}{" "}
            <a href={signup ? "/login/" : "/signup/"} className="text-link">
              {signup ? "Log in" : "Sign up"}
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}

export function Login() {
  return <AuthForm signup={false} />;
}
export function Signup() {
  return <AuthForm signup />;
}
export function Account() {
  const enquire = useEnquiry();
  const [user, set] = useState<User | null>(null);
  const [error, fail] = useState("");
  async function loadAccount() {
    fail("");
    if (hosted) {
      let choice = "";
      try {
        choice = localStorage.getItem("samvaad-product") || "";
      } catch {}
      set({ name: "", organisation: "Private preview", email: "", product: choice });
      return;
    }
    try {
      const data = await requestAccount();
      if (!data) window.location.replace("/login/");
      else set(data);
    } catch {
      fail("We couldn’t load your account. Please try again.");
    }
  }
  useEffect(() => {
    void loadAccount();
  }, []);
  async function logout() {
    try {
      await requestAccount({ action: "logout" });
      window.location.replace("/login/");
    } catch {
      fail("We couldn’t log you out. Please try again.");
    }
  }
  if (!user)
    return (
      <main id="main" className="profile-status">
        <p role="status">{error || "Opening your account…"}</p>
        {error && (
          <button onClick={loadAccount} className="text-link">
            Try again
          </button>
        )}
      </main>
    );
  const first = products.find((p) => p.id === user.product) ?? products[0];
  return (
    <main className="account-screen" id="main">
      <section className="shell profile-box">
        <header>
          <div>
            <span className="overline">{user.organisation}</span>
            <h1>{hosted ? "Explore Samvaad" : "Welcome, " + user.name}</h1>
            <p>{user.email}</p>
          </div>
          {hosted ? (
            <a className="text-link" href={endPath} target="_top">
              Log out
            </a>
          ) : (
            <button className="text-link" onClick={logout}>
              Log out
            </button>
          )}
        </header>
        {error && <p role="alert">{error}</p>}
        <div className="profile-choice">
          <div>
            <span className={"icon-tile " + first.id}>
              <Icon name={first.icon} />
            </span>
            <h2>{first.name}</h2>
            <p>{first.summary}. Try the interactive examples with sample data.</p>
          </div>
          <div className="tour-links">
            <a href={"/" + first.id + "/"} className="button primary">
              Open preview
            </a>
            <button className="button secondary" onClick={() => enquire({ kind: "demo", ids: [first.id] })}>
              Book a demo
            </button>
          </div>
        </div>
        <div className="profile-links">
          {products
            .filter((p) => p.id !== first.id)
            .map((p) => (
              <a href={"/" + p.id + "/"} className="text-link" key={p.id}>
                {p.name}
              </a>
            ))}
          <a href="/pricing/" className="text-link">
            Plans and pricing
          </a>
        </div>
      </section>
    </main>
  );
}
