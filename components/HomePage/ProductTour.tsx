"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { products, sources, type ProductId } from "../catalog";
import { Icon } from "../Icon";

const copy = {
  crm: {
    title: "Give every enquiry a next step",
    description:
      "See who’s handling each lead and what’s due next. Build a workflow to assign new enquiries, schedule calls and send WhatsApp follow-ups.",
  },
  software: {
    title: "Find colleges that fit a student’s rank",
    description:
      "Compare closing ranks across counselling rounds. Open a college profile to check fees, courses, seats and bonds, then track each student’s progress against new notices.",
  },
  extension: {
    title: "Fill MCC choices from a spreadsheet",
    description:
      "Upload the student’s ordered list to the Choice Filling Maker extension. Preview it, run auto-fill on the MCC portal, then check every entry before you submit or lock choices.",
  },
};

function Picker({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <label className="tour-select">
      <select aria-label={label} value={value} onChange={(e) => onChange(Number(e.target.value))}>
        {options.map((o, i) => (
          <option value={i} key={o}>
            {o}
          </option>
        ))}
      </select>
      <Icon name="down" size={15} />
    </label>
  );
}
function DemoWindow({ children, title }: { children: ReactNode; title: string }) {
  return (
    <div className="example">
      <div className="example-head">
        <b>{title}</b>
        <span>Interactive example</span>
      </div>
      {children}
    </div>
  );
}
export function Workflow() {
  const [source, setSource] = useState(2);
  const [action, setAction] = useState(0);
  const [complete, setComplete] = useState(false);
  return (
    <DemoWindow title="Lead workflow">
      <div className="workflow-steps">
        <div>
          <Image alt="" src={"/marks/" + sources[source].logo + ".svg"} width={29} height={29} />
          <div>
            <small>New lead from</small>
            <Picker
              label="Lead source"
              options={sources.map((s) => s.name)}
              value={source}
              onChange={(v) => {
                setSource(v);
                setComplete(false);
              }}
            />
          </div>
        </div>
        <div>
          <span className="flow-icon">
            <Icon name="person" size={21} />
          </span>
          <div>
            <small>Assign to</small>
            <b>Priya, NEET counsellor</b>
          </div>
        </div>
        <div>
          {action === 0 ? (
            <Image alt="" src="/marks/whatsapp.svg" width={29} height={29} />
          ) : (
            <span className="flow-icon">
              <Icon name={action === 1 ? "phone" : "checkCircle"} size={21} />
            </span>
          )}
          <div>
            <small>Next action</small>
            <Picker
              label="Workflow action"
              options={["Send WhatsApp message", "Schedule a follow-up call", "Update lead status"]}
              value={action}
              onChange={(v) => {
                setAction(v);
                setComplete(false);
              }}
            />
          </div>
        </div>
      </div>
      <div className="example-bottom" aria-live="polite">
        {complete ? (
          <>
            <span>
              <Icon name="checkCircle" size={17} />
              {["Message queued", "Call scheduled", "Lead updated"][action]} in preview
            </span>
            <button onClick={() => setComplete(false)}>Reset</button>
          </>
        ) : (
          <button className="run" onClick={() => setComplete(true)}>
            <Icon name="play" size={17} />
            Test workflow
          </button>
        )}
      </div>
    </DemoWindow>
  );
}

const records = [
  [
    ["SMS Medical College, Jaipur", 1742, 250, "₹64,000"],
    ["Dr. S. N. Medical College, Jodhpur", 3215, 250, "₹61,000"],
    ["RNT Medical College, Udaipur", 4390, 250, "₹63,000"],
  ],
  [
    ["Maulana Azad Medical College", 89, 250, "₹4,500"],
    ["University College of Medical Sciences", 342, 170, "₹7,200"],
    ["Lady Hardinge Medical College", 625, 240, "₹6,800"],
  ],
  [
    ["Madras Medical College, Chennai", 1356, 250, "₹18,000"],
    ["Stanley Medical College, Chennai", 2745, 250, "₹17,500"],
    ["Coimbatore Medical College", 4820, 200, "₹19,000"],
  ],
] as const;
export function Cutoffs() {
  const [year, setYear] = useState(0);
  const [region, setRegion] = useState(0);
  const [category, setCategory] = useState(0);
  const [detail, setDetail] = useState(-1);
  return (
    <DemoWindow title="NEET cutoffs">
      <div className="example-filters">
        <Picker label="Year" options={["2025", "2024", "2023"]} value={year} onChange={setYear} />
        <Picker
          label="State"
          options={["Rajasthan", "Delhi", "Tamil Nadu"]}
          value={region}
          onChange={(v) => {
            setRegion(v);
            setDetail(-1);
          }}
        />
        <Picker
          label="Category"
          options={["General", "OBC", "EWS", "SC", "ST"]}
          value={category}
          onChange={setCategory}
        />
      </div>
      <div className="college-list">
        <div>
          <span>MBBS college</span>
          <span>Closing rank</span>
        </div>
        {records[region].map(([name, rank, seats, fee], i) => (
          <div key={name}>
            <button onClick={() => setDetail(detail === i ? -1 : i)} aria-expanded={detail === i}>
              <span>
                <Icon name="college" size={17} />
                {name}
              </span>
              <b>
                {Math.round(
                  (rank + [0, 74, -36][year]) * [1, 1.68, 1.33, 5.89, 8.16][category],
                ).toLocaleString("en-IN")}
                <Icon name={detail === i ? "minus" : "add"} size={15} />
              </b>
            </button>
            {detail === i && (
              <p>
                Sample profile · {seats} seats · {fee} annual fee
              </p>
            )}
          </div>
        ))}
      </div>
      <p className="fine-print">Illustrative data only. Select a college to see a sample profile.</p>
    </DemoWindow>
  );
}
const choices = [
  "Maulana Azad Medical College",
  "SMS Medical College, Jaipur",
  "Madras Medical College, Chennai",
  "King George’s Medical University",
];
export function Extension() {
  const [count, setCount] = useState(0);
  const running = count > 0 && count < choices.length;
  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => setCount((c) => c + 1), 580);
    return () => window.clearTimeout(id);
  }, [running, count]);
  return (
    <DemoWindow title="Choice Filling Maker">
      <div className="sheet-row">
        <Image alt="" src="/marks/sheets.svg" width={29} height={29} />
        <div>
          <b>MBBS_choices.xlsx</b>
          <small>4 choices · Sample sheet</small>
        </div>
      </div>
      <ol className="choice-list">
        {choices.map((c, i) => (
          <li key={c}>
            <span>{i + 1}</span>
            {c}
            {i < count && <Icon name="checkCircle" size={18} />}
          </li>
        ))}
      </ol>
      <div className="example-bottom" aria-live="polite">
        {count === choices.length ? (
          <>
            <span>
              <Icon name="checkCircle" size={17} />4 choices ready for review
            </span>
            <button onClick={() => setCount(0)}>Reset</button>
          </>
        ) : (
          <button className="run" disabled={running} onClick={() => setCount(1)}>
            {running ? "Filling " + count + " of 4…" : "Try auto-fill preview"}
          </button>
        )}
      </div>
    </DemoWindow>
  );
}

export default function ProductTour() {
  const [id, setId] = useState<ProductId>("crm");
  useEffect(() => {
    function readHash() {
      const product = products.find((p) => "#" + p.id === window.location.hash);
      if (product) setId(product.id);
    }
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);
  const product = products.find((p) => p.id === id)!;
  return (
    <section className="product-section shell" id="products">
      {products.map((p) => (
        <span key={p.id} className="anchor" id={p.id} />
      ))}
      <div className="section-intro">
        <span className="overline">Our products</span>
        <h2>Three tools for NEET counselling</h2>
        <p>Choose one product, combine two or use the complete suite.</p>
      </div>
      <div className="product-selector" role="group" aria-label="Explore products">
        {products.map((p) => (
          <button
            key={p.id}
            aria-pressed={id === p.id}
            onClick={() => {
              setId(p.id);
              window.history.replaceState(null, "", "#" + p.id);
            }}
          >
            <Icon name={p.icon} size={20} />
            <span>{p.name}</span>
            <span>{p.short}</span>
          </button>
        ))}
      </div>
      <div className={"feature-view " + id}>
        <div className="feature-text">
          <div className={"icon-tile " + id}>
            <Icon name={product.icon} size={25} />
          </div>
          <h3>{copy[id].title}</h3>
          <p>{copy[id].description}</p>
          <ul>
            {product.features.map((item) => (
              <li key={item}>
                <Icon name="check" size={19} />
                {item}
              </li>
            ))}
          </ul>
          <div className="tour-links">
            <a className="button primary" href={"/" + id + "/"}>
              {id === "crm"
                ? "Explore CRM"
                : id === "extension"
                  ? "Explore the extension"
                  : "Explore software"}
            </a>
            <a className="text-link" href={"/pricing/#" + id}>
              View pricing
            </a>
          </div>
        </div>
        <div className="feature-example">
          {id === "crm" ? <Workflow /> : id === "software" ? <Cutoffs /> : <Extension />}
        </div>
      </div>
    </section>
  );
}
