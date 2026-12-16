"use client";

import Image from "next/image";
import { useState } from "react";
import { products, packs, sources, type ProductId } from "./catalog";
import { useEnquiry } from "./SiteShell";
import { Icon, type IconName } from "./Icon";
import { Workflow, Extension } from "./HomePage/ProductTour";
import { CollegeExplorer, RankComparison } from "./CollegeExplorer";

function Actions({ id }: { id: ProductId }) {
  const show = useEnquiry();
  return (
    <div className="tour-links">
      <button className="button primary" onClick={() => show({ kind: "demo", ids: [id] })}>
        <Icon name="calendar" size={19} />
        Book a free demo
      </button>
      <a className="button secondary" href={id === "extension" ? "#credit-packs" : "/pricing/#" + id}>
        {id === "extension" ? "See credit packs" : "View pricing"}
      </a>
    </div>
  );
}

function PageEnd({ id, heading }: { id: ProductId; heading: string }) {
  const enquire = useEnquiry();
  return (
    <section className="shell more-products">
      <div className="detail-cta">
        <div>
          <h2>{heading}</h2>
          <p>Choose a time and tell us what you’d like to see.</p>
        </div>
        <button className="button" onClick={() => enquire({ kind: "demo", ids: [id] })}>
          <Icon name="calendar" size={19} />
          Book a free demo
        </button>
      </div>
      <div className="related-tools">
        {products
          .filter((p) => p.id !== id)
          .map((p) => (
            <a key={p.id} href={"/" + p.id + "/"}>
              <span className={"icon-tile " + p.id}>
                <Icon name={p.icon} size={22} />
              </span>
              <span>
                <strong>{p.name}</strong>
                <small>{p.summary}</small>
              </span>
            </a>
          ))}
      </div>
    </section>
  );
}

const leads = [
  {
    name: "Ananya Rao",
    source: 0,
    initials: "AR",
    detail: "Asked about MBBS colleges in Karnataka.",
    owner: "Neha",
    time: "Today, 11:30 am",
    status: "Call due",
  },
  {
    name: "Dhruv Joshi",
    source: 2,
    initials: "DJ",
    detail: "Requested a BDS fee comparison.",
    owner: "Vikram",
    time: "Today, 2:00 pm",
    status: "New enquiry",
  },
  {
    name: "Meera Shah",
    source: 1,
    initials: "MS",
    detail: "Wants to compare state and All India quotas.",
    owner: "Neha",
    time: "Tomorrow, 10:00 am",
    status: "Follow-up",
  },
];
function LeadDesk() {
  const [selected, select] = useState(0);
  const [owners, assign] = useState(leads.map((l) => l.owner));
  const [done, setDone] = useState<number[]>([]);
  const record = leads[selected];
  return (
    <div className="desk product-window">
      <div className="window-row">
        <strong>My leads</strong>
        <span>Sample workspace</span>
      </div>
      <div className="sample-leads">
        {leads.map((l, i) => (
          <button key={l.name} aria-pressed={i === selected} onClick={() => select(i)}>
            <span className={"initials tone-" + i}>{l.initials}</span>
            <span>
              <b>{l.name}</b>
              <small>{sources[l.source].name}</small>
            </span>
            <span className={done.includes(i) ? "status complete" : "status"}>
              {done.includes(i) ? "Contacted" : l.status}
            </span>
          </button>
        ))}
      </div>
      <div className="lead-info" aria-live="polite">
        <p>{record.detail}</p>
        <div>
          <span>
            <Icon name="person" size={16} />
            Owner
          </span>
          <select
            aria-label="Assign counsellor"
            value={owners[selected]}
            onChange={(e) => assign(owners.map((o, i) => (i === selected ? e.target.value : o)))}
          >
            {["Neha", "Vikram", "Devika"].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <span>
            <Icon name="time" size={16} />
            Callback
          </span>
          <b>{done.includes(selected) ? "Completed" : record.time}</b>
        </div>
        <button
          className="desk-action"
          onClick={() =>
            setDone(done.includes(selected) ? done.filter((i) => i !== selected) : [...done, selected])
          }
        >
          <Icon name={done.includes(selected) ? "checkCircle" : "phone"} size={16} />
          {done.includes(selected) ? "Reopen callback" : "Mark as contacted"}
        </button>
      </div>
    </div>
  );
}

type Detail = [IconName, string, string];
const research: Detail[] = [
  [
    "college",
    "College profiles",
    "Check the campus location, ownership, available courses and year of establishment.",
  ],
  [
    "cash",
    "Fees, stipends and bonds",
    "Discuss the financial commitment and service requirements with the family.",
  ],
  [
    "cutoff",
    "Historical closing ranks",
    "Compare up to three years of available records for the same course and quota.",
  ],
  [
    "filter",
    "Round and category filters",
    "Narrow a search by state, category, quota and round before comparing colleges.",
  ],
  ["bell", "Counselling notices", "Find the notice for the right authority, course, round and phase."],
  [
    "leads",
    "Student tracking",
    "See who still needs to register, make a payment or prepare their choice list.",
  ],
];
function Details({ items }: { items: Detail[] }) {
  return (
    <div className="feature-detail">
      {items.map(([icon, title, desc]) => (
        <article key={title}>
          <span className="icon-tile">
            <Icon name={icon} size={22} />
          </span>
          <h3>{title}</h3>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  );
}

export function CrmPage() {
  return (
    <main id="main" className="crm-detail">
      <section className="lead-hero">
        <div className="shell detail-split">
          <div className="detail-copy">
            <span className="overline">Samvaad CRM</span>
            <h1>
              Give every student enquiry <span>a next step.</span>
            </h1>
            <p>
              Bring leads from WhatsApp, Meta, Facebook and Google Sheets into one list. Assign a counsellor
              and keep the next call in view.
            </p>
            <Actions id="crm" />
          </div>
          <LeadDesk />
        </div>
      </section>
      <section className="shell detail-space">
        <div className="section-intro">
          <span className="overline">Lead management</span>
          <h2>Know who’s following up today</h2>
          <p>
            A counsellor picking up a lead can see where it came from, who owns it and what needs to happen
            next.
          </p>
        </div>
        <Details
          items={[
            [
              "filter",
              "Find the right enquiry",
              "Search by name, filter by status or assignee, and review leads added during a specific period.",
            ],
            [
              "leads",
              "Share the workload",
              "Assign a lead to a teammate or use bulk edit to update a group of enquiries together.",
            ],
            [
              "phone",
              "Plan the next call",
              "Schedule a callback, rate the lead and update its status when the conversation moves forward.",
            ],
          ]}
        />
      </section>
      <section className="detail-tint" id="whatsapp">
        <div className="shell detail-split flip">
          <div className="detail-copy">
            <span className="overline">Workflow automation</span>
            <h2>Turn a reply into a follow-up</h2>
            <p>
              When a student replies to a WhatsApp template, the team can assign a counsellor, update the lead
              or schedule a call. Try a source and action in the workflow preview.
            </p>
            <a className="text-link" href="/integrations/">
              Explore CRM integrations
            </a>
          </div>
          <div className="feature-example">
            <Workflow />
          </div>
        </div>
      </section>
      <section className="shell detail-space detail-split">
        <div className="detail-copy">
          <span className="overline">WhatsApp follow-ups</span>
          <h2>Pick up a missed conversation</h2>
          <p>
            A student misses a call during class. Your team sends a callback option on WhatsApp. When the
            student responds, a counsellor can follow up at a better time.
          </p>
          <a className="text-link" href="/faqs/">
            Read CRM FAQs
          </a>
        </div>
        <ReplyPreview />
      </section>
      <PageEnd id="crm" heading="See a lead move through your CRM" />
    </main>
  );
}
function ReplyPreview() {
  const [reply, set] = useState("");
  return (
    <div className="chat-stage">
      <div className="sample-chat product-window">
        <div className="window-row">
          <strong>
            <Image src="/marks/whatsapp.svg" width={24} height={24} alt="" />
            WhatsApp
          </strong>
          <span>Example conversation</span>
        </div>
        <div className="conversation">
          <p>Hi Ananya, we tried to reach you about MBBS counselling. When would you like us to call?</p>
          {reply ? (
            <>
              <p className="reply">{reply}</p>
              <div className="reply-result" role="status">
                <Icon name="checkCircle" size={18} />
                {reply === "Call me today" ? "Callback added for today" : "Callback added for tomorrow"}
              </div>
              <button className="text-link" onClick={() => set("")}>
                Try again
              </button>
            </>
          ) : (
            <div className="reply-options">
              {["Call me today", "Tomorrow works"].map((r) => (
                <button key={r} onClick={() => set(r)}>
                  {r}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RoundTracker() {
  const stages = ["Registration", "Payment", "Choice filling", "Review"];
  const sample = ["Ananya R.", "Dhruv J.", "Meera S."];
  const [stage, move] = useState([0, 1, 2]);
  return (
    <div className="product-window tracker">
      <div className="window-row">
        <strong>Round 1 tracking</strong>
        <span>Sample students</span>
      </div>
      <div className="track-head">
        <b>MBBS</b>
        <span>All India quota</span>
      </div>
      {sample.map((name, i) => (
        <div className="track-person" key={name}>
          <div>
            <b>{name}</b>
            <select
              aria-label={"Current stage for " + name}
              value={stage[i]}
              onChange={(e) => move(stage.map((s, j) => (i === j ? Number(e.target.value) : s)))}
            >
              {stages.map((s, k) => (
                <option value={k} key={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div className="stage-bar">
            {stages.map((s, k) => (
              <i key={s} className={k <= stage[i] ? "passed" : ""} />
            ))}
          </div>
        </div>
      ))}
      <div className="track-foot">
        <span role="status">{stage.filter((s) => s === 3).length} of 3 ready for review</span>
        <button className="text-link" onClick={() => move([0, 1, 2])}>
          Reset
        </button>
      </div>
    </div>
  );
}

export function SoftwarePage() {
  return (
    <main id="main" className="software-detail">
      <CollegeExplorer hero />
      <section className="shell research-block">
        <div className="section-intro">
          <span className="overline">What you can compare</span>
          <h2>Look beyond the closing rank</h2>
          <p>
            A college may fit a student’s rank. Fees, available seats and bond terms can still change the
            order of their shortlist.
          </p>
        </div>
        <Details items={research} />
        <Actions id="software" />
      </section>
      <RankComparison home={false} />
      <section className="shell detail-space detail-split" id="tracking">
        <div className="detail-copy">
          <span className="overline">Notifications and tracking</span>
          <h2>See who still needs to act</h2>
          <p>
            Filter notices by state, course, round and phase. Then check where each student stands and which
            counsellor is handling the next step.
          </p>
          <p>Change a student’s stage in the example to update the review count.</p>
        </div>
        <div className="tracker-stage">
          <RoundTracker />
        </div>
      </section>
      <PageEnd id="software" heading="Walk through a counselling round" />
    </main>
  );
}

export function ChoiceSpotlight() {
  return (
    <section className="shell detail-space detail-split extension">
      <div className="detail-copy">
        <span className="overline">Choice Filling Extension</span>
        <h2>Keep every college in the student’s chosen order</h2>
        <p>
          Upload an ordered spreadsheet, check the preview and let the extension enter the choices on the MCC
          portal. The candidate reviews the entries before locking them.
        </p>
        <div className="tour-links">
          <a className="button primary" href="/extension/">
            Explore choice filling
          </a>
          <a className="text-link" href="/pricing/#extension">
            View credit packs
          </a>
        </div>
      </div>
      <div className="feature-example">
        <Extension />
      </div>
    </section>
  );
}

export function ExtensionPage() {
  return (
    <main id="main" className="extension-detail">
      <section className="choice-hero">
        <div className="shell detail-split extension">
          <div className="detail-copy">
            <span className="overline">Choice Filling Extension</span>
            <h1>
              From spreadsheet to <span>MCC choices.</span>
            </h1>
            <p>
              Enter a student’s preferences in the same order as their approved sheet. Try the preview with
              four sample choices.
            </p>
            <Actions id="extension" />
          </div>
          <div className="choice-demo">
            <Extension />
          </div>
        </div>
      </section>
      <section className="shell detail-space">
        <div className="section-intro">
          <span className="overline">How it works</span>
          <h2>Check the list before locking choices</h2>
        </div>
        <Details
          items={[
            [
              "sheet",
              "1. Upload the sheet",
              "Prepare the colleges and courses in the student’s preferred order, then upload the file in the extension.",
            ],
            [
              "list",
              "2. Review and fill",
              "Check each college and course in the preview. Start auto-fill on the MCC portal when the order is correct.",
            ],
            [
              "checkCircle",
              "3. Confirm with the student",
              "Review the entries on the portal together. The candidate decides when to submit and lock their choices.",
            ],
          ]}
        />
        <p className="independent">
          SamvaadCRM is independent of MCC. This preview uses a sample sheet and makes no changes to the
          official portal.
        </p>
      </section>
      <section id="credit-packs" className="credit-section">
        <div className="shell">
          <div className="section-intro">
            <span className="overline">Prepaid credits</span>
            <h2>Choose an upload pack</h2>
            <p>
              Pay for uploads without a monthly subscription. Check your remaining credits and previous
              uploads in the extension.
            </p>
          </div>
          <div className="pack-options">
            {packs.map((p) => (
              <article key={p.name}>
                <h3>{p.name}</h3>
                <strong>{p.price}</strong>
                <p>{p.credits} upload credits</p>
                <a className="button secondary" href={"/pricing/#extension~" + p.name.toLowerCase()}>
                  Choose {p.name}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PageEnd id="extension" heading="See how to check a choice list" />
    </main>
  );
}

const flows = [
  [
    "A student asks about MBBS fees on WhatsApp.",
    "The assigned counsellor receives the enquiry.",
    "A reply to a template can trigger a callback.",
  ],
  [
    "A student responds to a NEET counselling ad.",
    "The new lead appears with Meta Ads as its source.",
    "A workflow assigns a counsellor to follow up.",
  ],
  [
    "A parent fills in your Facebook lead form.",
    "The enquiry enters the CRM with its source.",
    "The team can schedule a call and update the status.",
  ],
  [
    "Your team prepares a lead list in Google Sheets.",
    "Import the list into the CRM for assignment.",
    "Start a follow-up workflow for the imported leads.",
  ],
];
export function IntegrationsPage() {
  const [active, change] = useState(0);
  const current = sources[active];
  return (
    <main id="main" className="integrations-detail">
      <section className="integration-hero">
        <div className="shell">
          <div className="section-intro">
            <span className="overline">CRM integrations</span>
            <h1>
              Bring student enquiries <span>into one inbox</span>
            </h1>
            <p>Choose a source to see how a new enquiry reaches your counselling team.</p>
          </div>
          <div className="source-pick" role="group" aria-label="Lead source">
            {sources.map((s, i) => (
              <button key={s.logo} aria-pressed={active === i} onClick={() => change(i)}>
                <Image alt="" width={27} height={27} src={"/marks/" + s.logo + ".svg"} />
                {s.name}
              </button>
            ))}
          </div>
          <div className="source-example" aria-live="polite">
            {flows[active].map((step, i) => (
              <div key={i}>
                {i === 0 ? (
                  <Image alt="" height={30} width={30} src={"/marks/" + current.logo + ".svg"} />
                ) : (
                  <Icon name={i === 1 ? "leads" : "workflow"} size={30} />
                )}
                <h3>{[current.name, "Samvaad CRM", "Next action"][i]}</h3>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="shell detail-space detail-split">
        <div className="detail-copy">
          <span className="overline">Lead routing</span>
          <h2>Choose what happens after an enquiry</h2>
          <p>
            Try a different source or next action to see the workflow result. This example won’t send a
            message or contact a student.
          </p>
          <a className="text-link" href="/crm/">
            Explore the full CRM
          </a>
        </div>
        <div className="feature-example">
          <Workflow />
        </div>
      </section>
      <PageEnd id="crm" heading="Plan your lead sources with us" />
    </main>
  );
}
