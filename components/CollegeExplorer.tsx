"use client";

import { Fragment, useId, useState } from "react";
import { Icon } from "@/components/Icon";

const courses = ["MBBS", "BAMS", "BDS", "NEET PG"];
const categories = ["General", "OBC", "EWS", "SC", "ST"];
const rounds = ["Round 1", "Round 2", "Round 3"];
const quotas = ["All India", "State"];
const years = ["2023", "2024", "2025"];

// The names, figures, and changes between rounds are all illustrative.
const colleges = [
  {
    name: "Riverbank",
    city: "Jaipur",
    state: "Rajasthan",
    type: "Government",
    quota: 0,
    seats: 150,
    fee: 58000,
    ranks: [1800, 3500, 4160],
  },
  {
    name: "Bluebell",
    city: "Pune",
    state: "Maharashtra",
    type: "Government",
    quota: 1,
    seats: 200,
    fee: 97000,
    ranks: [2370, 2960, 3890],
  },
  {
    name: "Ashoka Hills",
    city: "Mysuru",
    state: "Karnataka",
    type: "Private",
    quota: 1,
    seats: 100,
    fee: 635000,
    ranks: [9080, 11270, 10030],
  },
  {
    name: "North Park",
    city: "New Delhi",
    state: "Delhi",
    type: "Government",
    quota: 0,
    seats: 180,
    fee: 42000,
    ranks: [960, 1290, 840],
  },
];
const regions = ["All states", ...colleges.map((item) => item.state)];
const fmt = new Intl.NumberFormat("en-IN");

function rank(college: number, course: number, category: number, round: number, year: number, quota: number) {
  const base = colleges[college].ranks[year];
  return Math.round(
    base *
      [1, 7.91, 3.69, 0.65][course] *
      [1, 1.39, 1.14, 3.35, 5.81][category] *
      [1, 1.12, 1.23][round] *
      (quota ? 1.19 : 1),
  );
}

function SelectFilter({
  label,
  items,
  selected,
  change,
}: {
  label: string;
  items: string[];
  selected: number;
  change: (value: number) => void;
}) {
  return (
    <label className="ce-filter">
      <select aria-label={label} value={selected} onChange={(event) => change(Number(event.target.value))}>
        {items.map((item, i) => (
          <option key={item} value={i}>
            {item}
          </option>
        ))}
      </select>
      <Icon name="down" size={14} />
    </label>
  );
}

export function CollegeExplorer({ hero = false }: { hero?: boolean } = {}) {
  const prefix = useId();
  const [course, setCourse] = useState(0);
  const [state, setState] = useState(0);
  const [quota, setQuota] = useState(0);
  const [category, setCategory] = useState(0);
  const [round, setRound] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const atDefault = state === 0 && quota === 0 && category === 0 && round === 0;
  function reset() {
    setState(0);
    setQuota(0);
    setCategory(0);
    setRound(0);
    setExpanded(null);
  }
  return (
    <section className="ce-section" id="college-explorer" aria-labelledby={prefix + "-heading"}>
      <div className="shell">
        <div className="section-intro">
          <span className="overline">
            {hero ? "College research and admissions" : "NEET counselling software"}
          </span>
          {hero ? (
            <h1 id={prefix + "-heading"}>
              NEET counselling software for <span>education consultants</span>
            </h1>
          ) : (
            <h2 id={prefix + "-heading"}>Build a college shortlist for each student</h2>
          )}
          <p>
            Switch courses, filter by quota and category, then open a college to compare fees, seats and three
            years of closing ranks.
          </p>
        </div>
        <div className="ce-courses" role="group" aria-label="Course">
          {courses.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={course === i}
              onClick={() => {
                setCourse(i);
                setExpanded(null);
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="ce-window">
          <div className="ce-chrome" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>SamvaadCRM</span>
          </div>
          <div className="ce-workspace">
            <div className="ce-heading">
              <div>
                <span className="ce-hint">Sample data</span>
                <h3>{courses[course]} college explorer</h3>
              </div>
              <div className="ce-controls">
                <SelectFilter
                  label="College state"
                  items={regions}
                  selected={state}
                  change={(value) => {
                    setState(value);
                    setExpanded(null);
                  }}
                />
                <SelectFilter
                  label="Seat quota"
                  items={["All quotas", ...quotas]}
                  selected={quota}
                  change={setQuota}
                />
                <SelectFilter
                  label="Student category"
                  items={categories}
                  selected={category}
                  change={setCategory}
                />
                <SelectFilter label="Counselling round" items={rounds} selected={round} change={setRound} />
              </div>
            </div>
            <table className="ce-grid" aria-label="Illustrative college details and closing ranks">
              <thead>
                <tr>
                  <th>College</th>
                  <th>State</th>
                  <th>Type</th>
                  <th>Quota</th>
                  <th>2025 rank</th>
                  <th>
                    <span className="ce-read">Details</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {colleges.map((college, i) => {
                  if (state && college.state !== regions[state]) return null;
                  const activeQuota = quota ? quota - 1 : college.quota;
                  const ranks = years.map((_, y) =>
                    fmt.format(rank(i, course, category, round, y, activeQuota)),
                  );
                  const name =
                    college.name +
                    [" Medical College", " Ayurveda College", " Dental College", " Medical College"][course];
                  const isOpen = expanded === i;
                  const detailsId = prefix + "-profile-" + i;
                  return (
                    <Fragment key={college.name}>
                      <tr className={isOpen ? "ce-current" : ""}>
                        <th scope="row">
                          <div className="ce-campus">
                            <Icon name="college" size={18} />
                            <span>
                              {name}
                              <small>
                                {college.state} · {quotas[activeQuota]} quota
                              </small>
                            </span>
                          </div>
                        </th>
                        <td>{college.state}</td>
                        <td>{college.type}</td>
                        <td>{quotas[activeQuota]}</td>
                        <td>{ranks[2]}</td>
                        <td>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={isOpen ? detailsId : undefined}
                            aria-label={(isOpen ? "Close details for " : "View details for ") + name}
                            onClick={() => setExpanded(isOpen ? null : i)}
                          >
                            {isOpen ? "Close" : "Details"}
                            <Icon name="down" size={14} />
                          </button>
                        </td>
                      </tr>
                      {isOpen && (
                        <tr id={detailsId} className="ce-more">
                          <td colSpan={6}>
                            <dl>
                              <div>
                                <dt>City</dt>
                                <dd>{college.city}</dd>
                              </div>
                              <div>
                                <dt>Annual fees</dt>
                                <dd>₹{fmt.format(Math.round(college.fee * [1, 0.7, 0.8, 1.5][course]))}</dd>
                              </div>
                              <div>
                                <dt>Seats</dt>
                                <dd>{Math.round(college.seats * [1, 0.5, 0.6, 0.2][course])}</dd>
                              </div>
                              {years.map((year, y) => (
                                <div key={year}>
                                  <dt>{year} rank</dt>
                                  <dd>{ranks[y]}</dd>
                                </div>
                              ))}
                            </dl>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
            <div className="ce-notice">
              <span role="status">
                {state ? "1 college" : colleges.length + " colleges"} · {categories[category]} ·{" "}
                {rounds[round]}
              </span>
              <button type="button" onClick={reset} disabled={atDefault}>
                Reset filters
              </button>
            </div>
          </div>
        </div>
        <p className="ce-caption">The colleges and figures in this preview are fictional.</p>
      </div>
    </section>
  );
}

export function RankComparison({ home = true }: { home?: boolean } = {}) {
  const prefix = useId();
  const [category, setCategory] = useState(0);
  const [course, setCourse] = useState(0);
  const [year, setYear] = useState(2);
  const series = [0, 1].map((i) => years.map((_, y) => rank(i, course, category, 0, y, 0)));
  const max = Math.max(...series.flat());
  const step = Math.ceil(max / 4 / 250) * 250;
  const yPosition = (value: number) => 100 - (value / (step * 4)) * 100;
  const summary = series
    .map(
      (values, i) =>
        colleges[i].name + " " + values.map((v, y) => years[y] + " rank " + fmt.format(v)).join(", "),
    )
    .join(". ");
  return (
    <section className="ce-trends" id="closing-ranks" aria-labelledby={prefix + "-heading"}>
      <div className="shell">
        <div className="ce-copy">
          <span className="overline">Historical cutoffs</span>
          <h2 id={prefix + "-heading"}>How have closing ranks changed in three years?</h2>
          <p>
            Compare two colleges for the same course, category, quota and round. Change the filters to see how
            the cutoffs move, then select a year to check the exact ranks.
          </p>
          <p className="ce-caution">
            Past cutoffs can guide a shortlist. They do not guarantee a future allotment.
          </p>
          <a className="text-link rank-link" href={home ? "/software/" : "#tracking"}>
            {home ? "Explore counselling software" : "Explore student tracking"}
          </a>
        </div>
        <figure className="ce-chart">
          <figcaption>Closing rank comparison</figcaption>
          <div className="ce-meta">Sample data · All India quota · Round 1</div>
          <div className="ce-chart-controls">
            <SelectFilter label="Chart course" items={courses} selected={course} change={setCourse} />
            <SelectFilter
              label="Chart category"
              items={categories}
              selected={category}
              change={setCategory}
            />
          </div>
          <div className="ce-graph" role="img" aria-label={summary}>
            {[4, 3, 2, 1, 0].map((tick) => (
              <span className="ce-line" key={tick} style={{ top: (4 - tick) * 25 + "%" }}>
                <span>{fmt.format(tick * step)}</span>
              </span>
            ))}
            <div className="ce-paths">
              <div className="ce-highlight" style={{ left: year * 50 + "%" }} />
              <svg viewBox="0 0 200 100" preserveAspectRatio="none" aria-hidden="true">
                {series.map((values, i) => {
                  const [a, b, c] = values.map(yPosition);
                  const path =
                    "M0 " + a + " C40 " + a + ", 60 " + b + ", 100 " + b + " S160 " + c + ", 200 " + c;
                  return (
                    <path
                      key={i}
                      d={path}
                      stroke={i === 0 ? "#009c85" : "#3267db"}
                      strokeDasharray={i === 1 ? "7 7" : undefined}
                      strokeWidth="3.2"
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                    />
                  );
                })}
              </svg>
              {series.map((values, i) =>
                values.map((value, n) => (
                  <i
                    key={i + "-" + n}
                    className={"ce-dot ce-series" + i + (n === year ? " chosen" : "")}
                    style={{ left: n * 50 + "%", top: yPosition(value) + "%" }}
                  />
                )),
              )}
            </div>
          </div>
          <div className="ce-years" role="group" aria-label="Compare ranks for year">
            {years.map((label, i) => (
              <button key={label} type="button" aria-pressed={year === i} onClick={() => setYear(i)}>
                {label}
              </button>
            ))}
          </div>
          <div className="ce-legend" aria-live="polite" aria-atomic="true">
            <span className="ce-read">{years[year]} ranks</span>
            {series.map((values, i) => (
              <div key={i}>
                <i className={"ce-series" + i} />
                {colleges[i].name} <b>{fmt.format(values[year])}</b>
              </div>
            ))}
          </div>
        </figure>
      </div>
    </section>
  );
}
