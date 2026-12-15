"use client";
import { useState } from "react";
import { Brand } from "../SiteShell";
import { Icon, type IconName } from "../Icon";
import { sources } from "../catalog";

const menu = [
  ["Dashboard", "grid"],
  ["My leads", "leads"],
  ["Students", "cap"],
  ["Colleges", "college"],
  ["Results", "cutoff"],
  ["Workflows", "workflow"],
  ["Notifications", "bell"],
] as const;
type Page = (typeof menu)[number][0];
const periods = ["Last 7 days", "Last 30 days", "Last 90 days"];
const cards: {
  label: string;
  icon: IconName;
  values: string[];
  growth: string[];
  target: Page;
  color: string;
  path: string;
}[] = [
  {
    label: "Total leads",
    icon: "leads",
    values: ["1,248", "4,635", "12,940"],
    growth: ["18.6", "21.3", "26.1"],
    target: "My leads",
    color: "#3678fa",
    path: "M0 35C7 35 8 21 16 24S24 32 31 24 38 12 46 18 55 26 62 16 69 4 78 10 88 11 96 2",
  },
  {
    label: "Students",
    icon: "cap",
    values: ["856", "2,910", "7,823"],
    growth: ["12.4", "19.1", "23.4"],
    target: "Students",
    color: "#00ac85",
    path: "M0 35Q7 31 12 26T24 25 38 17 49 18 61 20 74 12 86 10 96 2",
  },
  {
    label: "Follow-ups",
    icon: "phone",
    values: ["342", "1,036", "3,156"],
    growth: ["8.2", "9.4", "11.7"],
    target: "My leads",
    color: "#9063eb",
    path: "M0 34Q7 36 13 27T26 23 39 16 53 19 65 17 77 10 88 9 96 3",
  },
  {
    label: "Admissions",
    icon: "college",
    values: ["128", "416", "1,174"],
    growth: ["16.5", "18.7", "20.9"],
    target: "Students",
    color: "#ed932d",
    path: "M0 32Q7 26 15 30T29 24 41 22 54 15 67 14 79 8 89 7 96 1",
  },
];
const entries = [
  ["Ira Sen", "WhatsApp", "Follow-up", "MBBS", "Choice filling"],
  ["Rohan Das", "Facebook", "New lead", "BDS", "Registered"],
  ["Zara Malik", "Google Sheets", "Contacted", "MBBS", "Payment due"],
  ["Vihaan Bose", "Meta Ads", "Follow-up", "BAMS", "Shortlisting"],
  ["Diya Rao", "WhatsApp", "Converted", "MBBS", "Admitted"],
];
const colleges = [
  ["SMS Medical College", "Jaipur", "Rajasthan", "1,742", "1,820"],
  ["Madras Medical College", "Chennai", "Tamil Nadu", "1,356", "1,582"],
  ["Maulana Azad Medical College", "New Delhi", "Delhi", "89", "110"],
  ["King George’s Medical University", "Lucknow", "Uttar Pradesh", "1,489", "1,594"],
  ["B. J. Medical College", "Ahmedabad", "Gujarat", "2,123", "2,246"],
];
const notes = [
  ["Round 1 registration", "All India Quota", "MBBS", "Open"],
  ["Choice filling window", "Rajasthan", "MBBS", "Open"],
  ["Seat matrix updated", "Uttar Pradesh", "BDS", "Updated"],
  ["Allotment results", "Tamil Nadu", "MBBS", "Published"],
  ["Document verification", "Delhi", "BDS", "Upcoming"],
];
const tables: Record<Exclude<Page, "Dashboard">, { columns: string[]; rows: string[][] }> = {
  "My leads": { columns: ["Student", "Source", "Lead status"], rows: entries.map((e) => e.slice(0, 3)) },
  Students: {
    columns: ["Student", "Course", "Counselling stage"],
    rows: entries.map((e) => [e[0], e[3], e[4]]),
  },
  Colleges: { columns: ["College", "City", "State"], rows: colleges.map((c) => c.slice(0, 3)) },
  Results: { columns: ["MBBS closing rank", "2025", "2024"], rows: colleges.map((c) => [c[0], c[3], c[4]]) },
  Workflows: {
    columns: ["When this happens", "Action", "Status"],
    rows: [
      ["New Facebook enquiry", "Assign counsellor", "Active"],
      ["Missed call", "Schedule follow-up", "Active"],
      ["WhatsApp reply", "Update lead status", "Active"],
      ["Google Sheets import", "Assign counsellor", "Active"],
      ["Demo booked", "Send confirmation", "Draft"],
    ],
  },
  Notifications: { columns: ["Notice", "Region", "Status"], rows: notes.map((n) => [n[0], n[1], n[3]]) },
};
function PreviewTable({ page }: { page: Exclude<Page, "Dashboard"> }) {
  const [search, setSearch] = useState("");
  const table = tables[page];
  const rows = table.rows.filter((row) => row.join(" ").toLowerCase().includes(search.toLowerCase().trim()));
  return (
    <div className="preview-table">
      <label className="dash-search">
        <Icon name="search" size={16} />
        <input
          type="search"
          aria-label={"Search " + page}
          placeholder={"Search " + page.toLowerCase()}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <table>
        <thead>
          <tr>
            {table.columns.map((c) => (
              <th key={c}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((v, i) => (
                <td key={i}>{i === 2 ? <span>{v}</span> : v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <p className="empty">
          No matches. <button onClick={() => setSearch("")}>Clear search</button>
        </p>
      )}
    </div>
  );
}

function ActivityChart({ period }: { period: number }) {
  const labels = [
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    ["1", "5", "10", "15", "20", "25", "30"],
    ["1", "15", "30", "45", "60", "75", "90"],
  ][period];
  const curve = [
    "M0 106C30 103 38 62 70 65S112 93 140 80 176 39 210 40 254 64 280 53 322 23 350 30 389 48 420 13",
    "M0 115C28 82 47 100 70 92S120 44 140 62 174 94 210 64 250 31 280 38 324 79 350 46 388 19 420 25",
    "M0 109C25 78 40 72 70 73S110 102 140 86 170 42 210 51 249 83 280 65 315 21 350 34 392 18 420 12",
  ][period];
  const second = [
    "M0 119Q29 118 70 96T140 108C176 115 179 74 210 76S250 100 280 86 320 52 350 62 390 81 420 47",
    "M0 127Q39 101 70 118T140 95Q180 88 210 100T280 70Q319 49 350 84T420 63",
    "M0 126Q44 84 70 99T140 100Q180 76 210 94T280 90Q319 59 350 68T420 47",
  ][period];
  const levels = [
    ["300", "200", "100", "0"],
    ["250", "150", "75", "0"],
    ["200", "150", "100", "0"],
  ][period];
  return (
    <section className="dash-chart">
      <div className="chart-heading">
        <b>Lead overview</b>
        <span>
          <i />
          Leads
          <i />
          Students
        </span>
      </div>
      <div className="chart-plot">
        <div className="chart-levels">
          {levels.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
        <svg
          viewBox="0 0 420 140"
          preserveAspectRatio="none"
          aria-label="Example trend of leads and students"
          role="img"
        >
          <defs>
            <linearGradient id="under" x1="0" x2="0" y1="0" y2="1">
              <stop stopColor="#4b93ff" stopOpacity=".23" />
              <stop offset="1" stopColor="#4b93ff" stopOpacity=".01" />
            </linearGradient>
          </defs>
          {[1, 47, 93, 139].map((y) => (
            <path key={y} d={"M0 " + y + "H420"} stroke="#dee7ef" strokeDasharray="4 4" />
          ))}
          <path d={curve + "L420 140H0Z"} fill="url(#under)" />
          <path d={curve} fill="none" stroke="#3477fa" strokeWidth="2.8" vectorEffect="non-scaling-stroke" />
          <path d={second} fill="none" stroke="#09b698" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div className="chart-labels">
        {labels.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </section>
  );
}
export default function Dashboard() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [period, setPeriod] = useState(0);
  const [seen, setSeen] = useState(false);
  function select(p: Page) {
    setPage(p);
    if (p === "Notifications") setSeen(true);
  }
  return (
    <div
      className="dash-frame"
      id="dashboard"
      role="region"
      aria-label="Interactive dashboard preview with sample data"
    >
      <div className="dash">
        <aside>
          <div className="dash-brand">
            <Brand />
          </div>
          <div className="dash-menu">
            {menu.map(([label, icon]) => (
              <button
                type="button"
                className={page === label ? "current" : ""}
                key={label}
                onClick={() => select(label)}
                aria-pressed={page === label}
              >
                <Icon name={icon} size={17} />
                {label}
              </button>
            ))}
          </div>
          <span className="sample-tag">Interactive preview</span>
        </aside>
        <div className="dash-content">
          <div className="dash-head">
            <div className="dash-title">
              <h2>{page}</h2>
              <span>Sample data</span>
            </div>
            <label className="dash-picker">
              <select
                value={page}
                aria-label="Preview section"
                onChange={(e) => select(e.target.value as Page)}
              >
                {menu.map(([p]) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
              <Icon name="down" size={15} />
            </label>
            <div className="dash-actions">
              {page === "Dashboard" && (
                <label className="period">
                  <Icon name="calendar" size={15} />
                  <select
                    aria-label="Dashboard time range"
                    value={period}
                    onChange={(e) => setPeriod(Number(e.target.value))}
                  >
                    {periods.map((p, i) => (
                      <option key={p} value={i}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <Icon name="down" size={13} />
                </label>
              )}
              <button
                type="button"
                className={"dash-bell " + (seen ? "" : "unread")}
                onClick={() => select(page === "Notifications" ? "Dashboard" : "Notifications")}
                aria-label={page === "Notifications" ? "Back to dashboard" : "Show notifications"}
              >
                <Icon name="bell" size={19} />
              </button>
              <div className="dash-avatar" />
            </div>
          </div>
          {page === "Dashboard" ? (
            <>
              <div className="metrics">
                {cards.map((c, i) => (
                  <button
                    key={c.label}
                    onClick={() => select(c.target)}
                    style={{ "--tone": c.color } as React.CSSProperties}
                  >
                    <span className="metric-name">
                      <span>
                        <Icon name={c.icon} size={17} />
                      </span>
                      {c.label}
                    </span>
                    <strong>{c.values[period]}</strong>
                    <span className="metric-delta">
                      <Icon name="trend" size={14} />
                      {c.growth[period]}%
                    </span>
                    <svg viewBox="0 0 96 46" className="spark" preserveAspectRatio="none" aria-hidden="true">
                      <defs>
                        <linearGradient id={"spark" + i} x1="0" y1="0" x2="0" y2="1">
                          <stop stopColor={c.color} stopOpacity=".2" />
                          <stop offset="1" stopColor={c.color} stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path d={c.path + "V46H0Z"} fill={"url(#spark" + i + ")"} />
                      <path
                        d={c.path}
                        fill="none"
                        stroke={c.color}
                        strokeWidth="2.1"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </button>
                ))}
              </div>
              <div className="dash-charts">
                <ActivityChart period={period} />
                <section className="lead-sources">
                  <b>Lead sources</b>
                  <div className="source-grid">
                    <div className="donut">
                      <div>
                        {cards[0].values[period]}
                        <small>Leads</small>
                      </div>
                    </div>
                    <ul>
                      {[sources[2].name, sources[0].name, sources[3].name, "Other"].map((s, i) => (
                        <li key={s}>
                          <i />
                          {s}
                          <span>{[42, 28, 18, 12][i]}%</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </div>
            </>
          ) : (
            <PreviewTable key={page} page={page} />
          )}
          <span className="mobile-sample">Interactive preview · Sample data</span>
        </div>
      </div>
    </div>
  );
}
