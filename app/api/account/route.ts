import { NextRequest, NextResponse } from "next/server";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { products } from "@/components/catalog";

type SqlValue = string | number;
interface Store {
  exec(sql: string): void;
  prepare(sql: string): {
    run(...params: SqlValue[]): { changes: number };
    get(...params: SqlValue[]): Record<string, SqlValue> | undefined;
  };
}

const cookie = "samvaad_session";
const maxAge = 7 * 24 * 3600;
const digest = (text: string) => createHash("sha256").update(text).digest("hex");
const hashPassword = (password: string, salt: string) =>
  new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 }, (err, key) =>
      err ? reject(err) : resolve(key),
    );
  });

let database: Store | undefined;
function getStore() {
  if (database) return database;
  // Node 24 provides node:sqlite. The project's Node 20 typings predate the module.
  const { DatabaseSync } = process.getBuiltinModule("node:sqlite") as {
    DatabaseSync: new (path: string) => Store;
  };
  const dir = process.env.SAMVAAD_DATA_DIR || join(process.cwd(), ".data");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(join(dir, "accounts.sqlite"));
  db.exec(`
 PRAGMA busy_timeout=4000;
 PRAGMA foreign_keys=ON;
 CREATE TABLE IF NOT EXISTS accounts (
 email TEXT PRIMARY KEY, name TEXT NOT NULL, organisation TEXT NOT NULL,
 product TEXT NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL
 );
 CREATE TABLE IF NOT EXISTS sessions (
 token TEXT PRIMARY KEY, email TEXT REFERENCES accounts(email) ON DELETE CASCADE, expires INTEGER NOT NULL
 );
 CREATE INDEX IF NOT EXISTS expiry ON sessions(expires);
 CREATE TABLE IF NOT EXISTS requests (key TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);
 `);
  database = db;
  return db;
}
function json(data: object, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}
function error(message: string, status = 400) {
  return json({ error: message }, status);
}
const sessionId = (req: NextRequest) => digest(req.cookies.get(cookie)?.value || "");
function limited(db: Store, key: string, limit: number) {
  const row = db
    .prepare(
      "INSERT INTO requests(key,hits,expires) VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET hits=hits+1 RETURNING hits",
    )
    .get(digest(key), Date.now() + 10 * 60 * 1000);
  return Number(row?.hits) > limit;
}
export async function GET(req: NextRequest) {
  if (!req.cookies.has(cookie)) return json({ user: null });
  const db = getStore();
  const user = db
    .prepare(
      "SELECT a.email,a.name,a.organisation,a.product FROM accounts a JOIN sessions s ON a.email=s.email WHERE s.token=? AND s.expires>?",
    )
    .get(sessionId(req), Date.now());
  return json({ user: user ?? null });
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return error("Use this website to sign in.", 403);
  const url = new URL(origin);
  const secure = url.protocol === "https:";
  if (
    url.host !== req.headers.get("host") ||
    (!secure && !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname))
  )
    return error("Use a secure connection to this website.", 403);
  if (req.headers.get("content-type")?.split(";")[0] !== "application/json")
    return error("Expected JSON.", 415);
  if (Number(req.headers.get("content-length")) > 4096) return error("The request is too large.", 413);
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return error("Please check your details.");
  const { action } = body;
  const db = getStore();
  db.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
  const settings = { httpOnly: true, secure, sameSite: "lax" as const, path: "/" };
  if (action === "logout") {
    db.prepare("DELETE FROM sessions WHERE token=?").run(sessionId(req));
    const out = json({ user: null });
    out.cookies.set(cookie, "", { ...settings, maxAge: 0 });
    return out;
  }
  if (action !== "signup" && action !== "login") return error("Unknown account action.");
  const field = (key: string) => (typeof body[key] === "string" ? (body[key].trim() as string) : "");
  const email = field("email").toLowerCase();
  const password = body.password;
  const name = field("name"),
    organisation = field("organisation");
  const product = products.find((p) => p.id === body.product)?.id || "crm";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254)
    return error("Enter a valid email address.");
  if (typeof password !== "string" || password.length < 8 || password.length > 128 || !password.trim())
    return error("Use a password with 8 to 128 characters.");
  if (action === "signup" && (!name || !organisation || name.length > 120 || organisation.length > 120))
    return error("Enter your name and organisation.");
  db.prepare("DELETE FROM requests WHERE expires<=?").run(Date.now());
  const address = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(db, "ip:" + address, 80) || limited(db, "email:" + email, 12))
    return error("Too many attempts. Please try again in 10 minutes.", 429);
  if (action === "signup") {
    const salt = randomBytes(16).toString("hex");
    const hash = (await hashPassword(password, salt)).toString("hex");
    const result = db
      .prepare(
        "INSERT OR IGNORE INTO accounts(email,name,organisation,product,salt,hash) VALUES(?,?,?,?,?,?)",
      )
      .run(email, name, organisation, product, salt, hash);
    if (!result.changes) return error("An account with this email already exists. Please log in.", 409);
  } else {
    const row = db.prepare("SELECT salt,hash FROM accounts WHERE email=?").get(email);
    const key = await hashPassword(password, String(row?.salt ?? "00000000000000000000000000000000"));
    if (!row || !timingSafeEqual(key, Buffer.from(String(row.hash), "hex")))
      return error("Email or password is incorrect.", 401);
  }
  const token = randomBytes(32).toString("hex");
  db.prepare("DELETE FROM sessions WHERE token=?").run(sessionId(req));
  db.prepare("INSERT INTO sessions(token,email,expires) VALUES(?,?,?)").run(
    digest(token),
    email,
    Date.now() + maxAge * 1000,
  );
  const user = db.prepare("SELECT name,email,organisation,product FROM accounts WHERE email=?").get(email);
  const out = json({ user });
  out.cookies.set(cookie, token, { ...settings, maxAge });
  return out;
}
