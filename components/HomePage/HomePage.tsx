"use client";
import styles from "./SoftwarePreview.module.css";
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
    heading: "Counselling software",
    intro: "Manage students, compare colleges and track updates for each counselling round.",
    features: [
      [
        "Student Management",
        "Manage each student’s profile",
        "Search by name, student ID, email or phone number.",
        "Review marks, rank, category and preferred states together.",
        "Assign a counsellor or contact the student by phone, email or WhatsApp.",
      ],
      [
        "College Management",
        "Find colleges that fit the student’s needs",
        "Search by college name or state.",
        "Filter by fees and government or private ownership.",
        "Compare courses, available seats and past cutoffs.",
      ],
      [
        "Counselling Tracking",
        "Follow each stage of counselling",
        "Check registration and document verification dates.",
        "See which stages are running, closed or yet to start.",
        "Review seat allotment updates and related documents.",
      ],
      [
        "Notification Tracking",
        "Keep up with priority notices",
        "Check dated updates for each counselling round.",
        "Spot registration notices and choice filling confirmations.",
        "Open the full list to review earlier announcements.",
      ],
    ],
  },
  {
    id: "extension",
    type: "choice",
    heading: "MCC Choice Filling Extension",
    intro:
      "Upload an Excel file. The extension finds matching colleges and fills MCC choices in preference order.",
    features: [
      [
        "Upload Excel",
        "Upload the student’s preference list",
        "Choose NEET UG or NEET PG in the extension.",
        "Upload the Excel or CSV file and check the college and course columns.",
        "Use the sheet’s row order or set a Priority or Preference column.",
      ],
      [
        "Match colleges",
        "Check the matches before filling",
        "Select Preview to match each row with the available MCC choices.",
        "For PG choices, check the college, degree, branch and quota.",
        "Review any unmatched rows and correct the file before continuing.",
      ],
      [
        "Auto-fill",
        "Fill choices in preference order",
        "Select Start filling to add the matched choices automatically.",
        "Compare the filled list with the student’s approved preferences.",
        "The candidate reviews, saves and locks the final choices on the portal.",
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
const screens = [
  ["students", 660, 1478, "Student profiles with ranks, preferred states and counsellor assignment"],
  ["colleges", 604, 1924, "College directory with recommended colleges, search and filters"],
  ["rounds", 532, 1488, "Counselling timeline with registration, verification and allotment dates"],
  ["notifications", 1158, 930, "Priority notifications for registration and choice filling"],
] as const;

function SoftwarePreview({ index }: { index: number }) {
  const [name, width, height, alt] = screens[index];
  const wide = name === "notifications";
  return (
    <div className={styles.stage}>
      <div
        className={styles[name]}
        tabIndex={wide ? undefined : 0}
        role="group"
        aria-label={wide ? alt : alt + " — scroll for more"}
      >
        <Image
          src={"/software-preview/" + name + ".png"}
          width={width}
          height={height}
          alt={alt}
          draggable={false}
          unoptimized
        />
      </div>
      {name === "rounds" && (
        <Image
          className={styles.timeline}
          src="/software-preview/timeline.png"
          width={592}
          height={592}
          alt="Overview of closed, running and upcoming stages"
          draggable={false}
          unoptimized
        />
      )}
    </div>
  );
}
const choiceScreens = [
  ["upload", 854, 898, "MCC Choice Helper file upload with sheet, college and course columns"],
  ["matches", 854, 708, "Preview report showing the colleges and courses matched to Excel rows"],
  [
    "autofill",
    1706,
    1500,
    "Filled choices on the practice portal with college, course, quota and preference number",
  ],
] as const;

function ChoiceArt({ index }: { index: number }) {
  const [name, width, height, alt] = choiceScreens[index];
  return (
    <figure className={styles.choiceScreen}>
      <Image
        className={name === "upload" ? styles.upload : undefined}
        key={name}
        src={"/choice-preview/" + name + ".png"}
        width={width}
        height={height}
        alt={alt}
        draggable={false}
        unoptimized
      />
      <figcaption>Extension demo · Practice data</figcaption>
    </figure>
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
        <div
          className={story.type === "study" ? "banner-tabs " + styles.tabs : "banner-tabs"}
          role="group"
          aria-label={story.heading}
        >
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
            ) : id === "software" ? (
              <SoftwarePreview key={active} index={active} />
            ) : (
              <ChoiceArt index={active} />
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
