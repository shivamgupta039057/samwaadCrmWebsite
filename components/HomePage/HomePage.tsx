"use client";
import Image from "next/image";
import { Fragment, useState } from "react";
import { Icon } from "../Icon";
import { sources, type ProductId } from "../catalog";
import { HomeFAQ } from "../FAQ";
import { useEnquiry } from "../SiteShell";
import Reviews from "../Reviews";

const stories = [
  {
    id: "crm",
    type: "calls",
    heading: "Stay on top of every student call",
    intro: "Give each enquiry an owner and a clear next step.",
    features: [
      [
        "Call follow-ups",
        "Know who to call next",
        "See the student’s name, course and callback time together.",
        "Plan the next call while the conversation is still fresh.",
        "Mark a lead as contacted after you speak.",
      ],
      [
        "Lead assignment",
        "Share calls across your team",
        "Assign each student to a counsellor.",
        "Filter the lead list by owner when reviewing workloads.",
        "Reassign a group of leads together.",
      ],
      [
        "Lead tracking",
        "See how each enquiry is progressing",
        "Check which students are new, contacted or ready for counselling.",
        "Filter by status before planning the day’s calls.",
        "Update the record after a campus visit.",
      ],
    ],
  },
  {
    id: "crm",
    type: "chat",
    heading: "Follow up on WhatsApp",
    intro: "Keep the conversation going when a student misses a call.",
    features: [
      [
        "Templates",
        "Make every message personal",
        "Use a student’s name and course in a saved message.",
        "Offer a callback when a student is busy.",
        "Reuse the same template across your team.",
      ],
      [
        "Replies",
        "Turn a reply into a callback",
        "Give students a simple way to request another call.",
        "Use their reply to trigger a follow-up.",
        "Assign the next conversation to a counsellor.",
      ],
      [
        "Automation",
        "Connect messages to your workflow",
        "Start a workflow when a new enquiry arrives.",
        "Set a time delay before the follow-up.",
        "Update the lead status when the student responds.",
      ],
    ],
  },
  {
    id: "software",
    type: "study",
    heading: "NEET counselling software",
    intro: "Compare colleges, check past cutoffs and track each round.",
    features: [
      [
        "College profiles",
        "Shortlist colleges with the family",
        "Explore MBBS, BDS, BAMS and NEET PG options.",
        "Compare fees, stipends, available seats and bond terms.",
        "Check the location and ownership of each college.",
      ],
      [
        "Cutoffs",
        "Compare three years of closing ranks",
        "Filter by state, category, quota and counselling round.",
        "Review the same course across different years.",
        "Use historical ranks as guidance. Allotment is never guaranteed.",
      ],
      [
        "Round tracking",
        "See who still needs to act",
        "Check the latest notices for each course and round.",
        "Track registration, payment and choice filling.",
        "See which counsellor is responsible for each student.",
      ],
    ],
  },
  {
    id: "extension",
    type: "choice",
    heading: "MCC Choice Filling Extension",
    intro: "Move a student’s ordered spreadsheet into the MCC portal.",
    features: [
      [
        "Upload",
        "Start with the approved sheet",
        "Prepare colleges and courses in the student’s preferred order.",
        "Upload the spreadsheet in the extension.",
        "Check the number of choices in the preview.",
      ],
      [
        "Auto-fill",
        "Enter choices in sheet order",
        "Compare the preview with the student’s original list.",
        "Start auto-fill on the MCC portal.",
        "Keep the same preference order from the first row to the last.",
      ],
      [
        "Final review",
        "Keep the student in control",
        "Confirm each college and course with the candidate.",
        "Review the final order together on the portal.",
        "The candidate decides when to submit and lock the list.",
      ],
    ],
  },
] as const;
type Story = (typeof stories)[number];
const students = ["Ananya Rao", "Dhruv Joshi", "Meera Shah", "Rohan Nair", "Isha Sen"];
function Phone({ chat, index }: { chat: boolean; index: number }) {
  const prompts = [
    "Hi Ananya, we tried to reach you about MBBS counselling. Would you like a callback?",
    "Hi Ananya, when would you like to discuss your college shortlist?",
    "Hi Ananya, thanks for your enquiry. Neha will call you about MBBS counselling.",
  ];
  return (
    <div className={"phone-art " + (chat ? "wa-art" : "")} aria-hidden="true">
      <div className="handset">
        <div className="phone-status">
          9:41
          <span />
          <b>5G ▰</b>
        </div>
        {chat ? (
          <>
            <div className="chat-title">
              <i>AR</i>Ananya Rao
              <Icon name="phone" size={17} />
            </div>
            <div className="chat-sample">
              <small>Today</small>
              <p>
                {prompts[index]}
                <small>10:20 am</small>
              </p>
              <p>
                {["Yes, call me", "After 3 pm, please", "Thank you!"][index]}
                <small>10:22 am</small>
              </p>
            </div>
          </>
        ) : (
          <>
            <strong>{["Today’s calls", "My leads", "Lead status"][index]}</strong>
            {students.map((n, i) => (
              <div className="mini-call" key={n}>
                <i>{n.split(" ").map((s) => s[0])}</i>
                <div>
                  <b>{n}</b>
                  <small>
                    {
                      [
                        [
                          "MBBS · 10:30 am",
                          "BDS · 11:00 am",
                          "MBBS · 12:15 pm",
                          "BAMS · 2:00 pm",
                          "BDS · 3:30 pm",
                        ],
                        ["Neha", "Vikram", "Neha", "Devika", "Vikram"],
                        ["New enquiry", "Contacted", "Office visited", "Follow-up", "Contacted"],
                      ][index][i]
                    }
                  </small>
                </div>
                <Icon name={index === 0 ? "phone" : index === 1 ? "person" : "checkCircle"} size={17} />
              </div>
            ))}
          </>
        )}
      </div>
      <div className="phone-note">
        <span>
          {chat ? (
            <Image src="/marks/whatsapp.svg" alt="" width={25} height={25} />
          ) : (
            <Icon name={index === 0 ? "time" : index === 1 ? "leads" : "checkCircle"} />
          )}
        </span>
        <div>
          <b>
            {
              (chat
                ? ["Callback requested", "Call scheduled", "Workflow updated"]
                : ["Next call", "Assigned to Neha", "New enquiry"])[index]
            }
          </b>
          <small>
            {
              (chat
                ? ["Ananya Rao", "Today at 3:00 pm", "Follow-up added"]
                : ["Today at 10:30 am", "MBBS counselling", "From Facebook"])[index]
            }
          </small>
        </div>
      </div>
    </div>
  );
}
function ProductArt({ study, index }: { study: boolean; index: number }) {
  const title = study
    ? ["College profile", "Closing ranks", "Round 1 tracking"][index]
    : ["Choice list preview", "Auto-fill progress", "Review preferences"][index];
  const rows = study
    ? [
        [
          ["Course", "MBBS"],
          ["Seats", "150"],
          ["Annual fees", "₹58,000"],
          ["Ownership", "Government"],
        ],
        [
          ["2023", "1,800"],
          ["2024", "3,500"],
          ["2025", "4,160"],
        ],
        [
          ["Ananya Rao", "Registered"],
          ["Dhruv Joshi", "Payment due"],
          ["Meera Shah", "Choice filling"],
          ["Isha Sen", "In review"],
        ],
      ][index]
    : [
        ["Riverbank Medical College", "MBBS"],
        ["Bluebell Medical College", "MBBS"],
        ["North Park Medical College", "MBBS"],
        ["Ashoka Hills Medical College", "MBBS"],
      ];
  return (
    <div className={"paper-stage " + (study ? "study" : "choice")} aria-hidden="true">
      <div className="paper">
        <div className="paper-title">
          <Icon
            name={study ? (["college", "cutoff", "bell"][index] as "college" | "cutoff" | "bell") : "puzzle"}
          />
          {title}
          <small>Sample</small>
        </div>
        <strong>
          {study ? (
            index === 2 ? (
              "MBBS · All India quota"
            ) : (
              "Riverbank Medical College"
            )
          ) : (
            <>
              <Image src="/marks/sheets.svg" width={22} height={22} alt="" /> MBBS_choices.xlsx
            </>
          )}
        </strong>
        {rows.map(([k, v], i) => (
          <div key={k} className="paper-line">
            {!study && <i>{i + 1}</i>}
            {k}
            {study && index === 1 && <span style={{ width: [23, 42, 56][i] + "%" }} />}
            <b>{v}</b>
            {!study && index > 0 && (index === 2 || i < 3) && <Icon name="checkCircle" size={16} />}
          </div>
        ))}
        <div className="paper-foot">
          {study
            ? ["Jaipur · Rajasthan", "General · Round 1", "4 students"][index]
            : ["4 choices ready to check", "3 of 4 choices entered", "4 choices ready for review"][index]}
        </div>
      </div>
    </div>
  );
}
function Feature({ story, detail = false }: { story: Story; detail?: boolean }) {
  const enquire = useEnquiry();
  const [active, set] = useState(0);
  const [, title, ...points] = story.features[active];
  const id: ProductId = story.id;
  return (
    <section id={story.type === "chat" ? "whatsapp" : id} className={"banner-story " + story.type}>
      <div className="shell">
        <div className="section-intro">
          <h2>{story.heading}</h2>
          <p>{story.intro}</p>
        </div>
        <div className="banner-tabs" role="group" aria-label={story.heading}>
          {story.features.map(([label], i) => (
            <button key={label} aria-pressed={active === i} onClick={() => set(i)}>
              {label}
            </button>
          ))}
        </div>
        <div className="banner-content">
          <div className="story-art">
            {id === "crm" ? (
              <Phone chat={story.type === "chat"} index={active} />
            ) : (
              <ProductArt study={id === "software"} index={active} />
            )}
          </div>
          <div className="story-text" aria-live="polite">
            <h3>{title}</h3>
            <ul>
              {points.map((p) => (
                <li key={p}>
                  <Icon name="check" size={21} />
                  {p}
                </li>
              ))}
            </ul>
            {detail ? (
              <button className="button primary" onClick={() => enquire({ kind: "demo", ids: [id] })}>
                Book a free demo
              </button>
            ) : (
              <a className="button primary" href={"/" + id + (story.type === "chat" ? "/#whatsapp" : "/")}>
                {story.type === "chat"
                  ? "Explore CRM automation"
                  : id === "crm"
                    ? "Explore Samvaad CRM"
                    : id === "software"
                      ? "Explore counselling software"
                      : "Explore choice filling"}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
export function ProductFeature({ type }: { type: Story["type"] }) {
  const story = stories.find((item) => item.type === type)!;
  return <Feature story={story} detail />;
}

function LeadCapture() {
  const enquire = useEnquiry();
  return (
    <section id="lead-capture" className="shell capture" aria-labelledby="capture-heading">
      <span>CRM integrations</span>
      <h2 id="capture-heading">
        Every student enquiry, <em>in one place</em>
      </h2>
      <div className="capture-panel">
        <div>
          <div className="capture-icon">
            <Icon name="leads" size={28} />
          </div>
          <h3>Capture leads automatically</h3>
          <ul>
            {[
              "Bring Facebook lead forms and Meta Ads enquiries straight into Samvaad CRM.",
              "Collect incoming messages through the WhatsApp Business API.",
              "Import student lists from Google Sheets and assign each lead to a counsellor.",
              "See where each enquiry came from and who will follow up next.",
            ].map((point) => (
              <li key={point}>
                <Icon name="check" size={20} />
                {point}
              </li>
            ))}
          </ul>
          <button className="button primary" onClick={() => enquire({ kind: "demo", ids: ["crm"] })}>
            Book a free demo
          </button>
        </div>
        <div
          className="capture-map"
          role="img"
          aria-label="Sample leads from WhatsApp API, Meta Ads, Facebook and Google Sheets flowing into Samvaad CRM"
        >
          <svg viewBox="0 0 520 370" fill="none" aria-hidden="true">
            {sources.map((s, i) => {
              const y = 65 + i * 80;
              return (
                <g key={s.logo}>
                  <path d={`M164 ${y} C235 ${y} 193 185 264 185`} stroke="#66b9ae" strokeWidth="1.7" />
                  <rect x="18" y={y - 23} width="146" height="46" rx="10" />
                  <image href={`/marks/${s.logo}.svg`} x="29" y={y - 12} width="24" height="24" />
                  <text x="60" y={y + 5} fontSize="13" fontWeight="600">
                    {s.logo === "whatsapp" ? "WhatsApp API" : s.name}
                  </text>
                  <circle cx="164" cy={y} r="3.5" fill="white" stroke="#009b83" strokeWidth="2" />
                </g>
              );
            })}
            <rect x="253" y="45" width="250" height="280" rx="13" />
            <image href="/samvaad-crm-logo.png" x="271" y="61" width="136" height="27" />
            <text x="271" y="123" fontWeight="700" fontSize="17">
              My leads
            </text>
            <text x="485" y="123" fontSize="11" textAnchor="end" fill="#53667b">
              Sample data
            </text>
            {["Ananya Rao", "Dhruv Joshi", "Meera Shah", "Rohan Jain"].map((name, i) => (
              <g key={name} transform={`translate(271 ${158 + i * 44})`}>
                <path d="M0 -21h214" stroke="#e4edf3" />
                <text y="5" fontSize="13" fontWeight="600">
                  {name}
                </text>
                <rect
                  x="107"
                  y="-12"
                  width="107"
                  height="24"
                  rx="12"
                  style={{ fill: i % 2 ? "#eef3ff" : "#e4f8f2", filter: "none", stroke: "none" }}
                />
                <text x="160" y="4" textAnchor="middle" fontSize="12" fill={i % 2 ? "#3056af" : "#007867"}>
                  {sources[i].name}
                </text>
              </g>
            ))}
            <circle cx="232" cy="185" r="16" fill="#008c79" />
            <path
              d="M225 185h14m-6 -6 6 6-6 6"
              stroke="white"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const enquire = useEnquiry();
  return (
    <main id="main" className="sam-home">
      <section className="banner-hero">
        <div className="shell banner-grid">
          <div className="banner-copy">
            <div className="banner-label">
              <i />
              CRM for NEET counselling teams
            </div>
            <h1>
              Turn student
              <br /> enquiries into
              <br /> <span>admissions.</span>
            </h1>
            <p>
              Capture leads, schedule calls and follow up on WhatsApp. With Samvaad CRM, every counsellor
              knows who to contact next.
            </p>
            <button className="button primary" onClick={() => enquire({ kind: "demo", ids: ["crm"] })}>
              <Icon name="calendar" size={19} />
              Book a free demo
            </button>
          </div>
          <Image
            className="banner-dashboard"
            src="/crm-dashboard.svg"
            width={960}
            height={746}
            alt="Samvaad CRM dashboard showing sample enquiries, lead sources and upcoming student calls"
            draggable={false}
            unoptimized
            priority
          />
        </div>
      </section>
      <section className="source-strip shell" id="integrations">
        <p>Bring enquiries from the tools you already use</p>
        <div>
          {sources.map((s) => (
            <a href="/integrations/" key={s.logo}>
              <Image src={"/marks/" + s.logo + ".svg"} alt="" width={34} height={34} />
              {s.name}
            </a>
          ))}
        </div>
      </section>
      <div id="products">
        {stories.map((story) => (
          <Fragment key={story.type}>
            <Feature story={story} />
            {story.type === "chat" && <LeadCapture />}
          </Fragment>
        ))}
      </div>
      <Reviews />
      <HomeFAQ />
      <section className="last-demo">
        <div className="shell">
          <h2>See Samvaad in action</h2>
          <button className="button primary" onClick={() => enquire({ kind: "demo" })}>
            <Icon name="calendar" size={19} />
            Book a free demo
          </button>
        </div>
      </section>
    </main>
  );
}
