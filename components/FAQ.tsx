"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Icon, type IconName } from "./Icon";
import { contact, packs } from "./catalog";
import { useEnquiry } from "./SiteShell";

type Question = {
  title: string;
  answer: string;
  link?: [href: string, label: string];
  featured?: boolean;
};

type Topic = { id: string; label: string; icon: IconName; items: Question[] };

const topics: Topic[] = [
  {
    id: "start",
    label: "Getting started",
    icon: "layers",
    items: [
      {
        title: "Which Samvaad product should I start with?",
        answer:
          "Choose Samvaad CRM if your team needs to organise enquiries and follow-ups. Use Counselling Software to research colleges and track NEET rounds. If you already have an ordered list of choices, the Choice Filling Extension helps you enter it on the MCC portal.",
        featured: true,
      },
      {
        title: "Can I use just one product?",
        answer:
          "Yes. You can choose one product, combine two or use all three. On the pricing page, select only the products your team needs to see the relevant options.",
        link: ["/pricing/", "Compare product options"],
      },
      {
        title: "What can my team see in a demo?",
        answer:
          "Pick the products you want to try and share a task your team handles regularly. For example, you could ask to see how to follow up on a new enquiry, compare closing ranks or preview a choice list.",
      },
    ],
  },
  {
    id: "crm",
    label: "Samvaad CRM",
    icon: "leads",
    items: [
      {
        title: "Where can I import student enquiries from?",
        answer:
          "You can sync enquiries from Facebook lead forms, Meta ads and WhatsApp. If your team already keeps a lead list in Google Sheets, you can import it into the CRM.",
        link: ["/crm/", "Explore Samvaad CRM"],
        featured: true,
      },
      {
        title: "How can I see who is following up with a student?",
        answer:
          "Check the assignee on the student’s lead record. You can filter the lead list by counsellor or status to review a team member’s enquiries and reassign a lead when someone else takes over.",
      },
      {
        title: "Can a WhatsApp reply trigger a follow-up?",
        answer:
          "Yes. Start a workflow when a student replies to a WhatsApp template. You can then assign a counsellor, update the lead status, schedule a call or send another WhatsApp message.",
      },
    ],
  },
  {
    id: "software",
    label: "Counselling Software",
    icon: "cap",
    items: [
      {
        title: "Which courses and college details can I explore?",
        answer:
          "You can explore MBBS, BDS, BAMS and NEET PG options. Open a college profile to check available course details, fees, stipends, seats and bond requirements.",
        link: ["/software/", "Explore Counselling Software"],
      },
      {
        title: "How do I compare NEET cutoffs across years?",
        answer:
          "Select a course, state, quota and category, then compare the same counselling round across up to three years of available closing ranks. Historical cutoffs can help you build a shortlist, but they cannot guarantee an allotment.",
        featured: true,
      },
      {
        title: "How can I track students through a counselling round?",
        answer:
          "Filter the notices by state, course, round and phase. In the tracking view, check which students still need to register, complete payment or fill their choices. Filter by staff member to review one counsellor’s list.",
      },
    ],
  },
  {
    id: "extension",
    label: "Choice Filling Extension",
    icon: "puzzle",
    items: [
      {
        title: "How does the extension fill choices on the MCC portal?",
        answer:
          "Put the colleges and courses in the candidate’s preferred order in a spreadsheet. Upload the sheet, review the preview and start auto-fill. The extension enters the choices in sheet order. Check the completed list with the candidate before they submit or lock it.",
        link: ["/extension/", "Explore the Choice Filling Extension"],
        featured: true,
      },
      {
        title: "What should I do if the order in the preview is wrong?",
        answer:
          "Pause before starting auto-fill. Correct the order in the source spreadsheet and upload the revised list. Check the first and last preferences, and compare each college and course with the candidate’s list.",
      },
      {
        title: "Is Samvaad part of the Medical Counselling Committee?",
        answer:
          "No. SamvaadCRM is independent of MCC. Use the official portal to confirm current notices and deadlines, and have the candidate review their final preferences there.",
      },
      {
        title: "Where can I check past uploads and remaining credits?",
        answer:
          "Open the extension and sign in. Use the upload history to review previous files and the credit ledger to check your balance and usage.",
      },
    ],
  },
  {
    id: "pricing",
    label: "Plans & pricing",
    icon: "cash",
    items: [
      {
        title: "How much do the CRM and counselling software cost?",
        answer:
          "CRM costs ₹499 per user per month, or ₹599 with the extension and 10 included credits. Choose three or six months of CRM access. Counselling Software starts at ₹19,999 per year.",
        link: ["/pricing/", "Build a plan"],
      },
      {
        title: "Do I need a monthly subscription for the extension?",
        answer: `No. The extension uses prepaid upload credits. The available packs are ${packs.map(({ credits, price }) => `${credits} credits for ${price}`).join(", ")}. You can request a credit pack on its own or add it to a team quote.`,
        link: ["/pricing/#extension", "Compare credit packs"],
      },
    ],
  },
];

function QuestionList({ items }: { items: Question[] }) {
  return (
    <div className="questions">
      {items.map(({ title, answer, link }) => (
        <details key={title}>
          <summary>
            {title}
            <Icon name="add" />
          </summary>
          <p>
            {answer}
            {link && (
              <>
                {" "}
                <Link className="text-link" href={link[0]}>
                  {link[1]}
                </Link>
              </>
            )}
          </p>
        </details>
      ))}
    </div>
  );
}

export function HomeFAQ({ product }: { product?: import("./catalog").ProductId } = {}) {
  return (
    <section className="faq shell" id="faq" aria-labelledby="home-faq-title">
      <h2 id="home-faq-title">Frequently asked questions</h2>
      <QuestionList
        items={
          product
            ? topics.filter((t) => t.id === product).flatMap((t) => t.items)
            : topics.flatMap(({ items }) =>
                items.filter(
                  (item) =>
                    item.featured ||
                    item.title === "Can I use just one product?" ||
                    item.title === "Can a WhatsApp reply trigger a follow-up?" ||
                    item.title === "How can I track students through a counselling round?",
                ),
              )
        }
      />
      <Link href="/faqs/" className="text-link">
        View all FAQs
      </Link>
    </section>
  );
}

const filters: Omit<Topic, "items">[] = [{ id: "all", label: "All topics", icon: "grid" }, ...topics];

function words(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export default function FAQ() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("all");
  const search = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const enquire = useEnquiry();
  const terms = words(query).split(" ").filter(Boolean);
  const matches = topics
    .filter((topic) => active === "all" || active === topic.id)
    .map((topic) => ({
      ...topic,
      items: topic.items.filter(({ title, answer }) => {
        const content = words([topic.label, title, answer].join(" "));
        return terms.every((term) => content.includes(term));
      }),
    }))
    .filter((topic) => topic.items.length);
  const count = matches.reduce((sum, topic) => sum + topic.items.length, 0);

  function clearSearch() {
    setQuery("");
    search.current?.focus();
  }

  return (
    <main className="faq-page" id="main">
      <header className="shell faq-heading">
        <h1>
          Frequently asked <span>questions</span>
        </h1>
        <p>Find answers about Samvaad CRM, NEET counselling, MCC choice filling and pricing.</p>
        <div role="search" className="faq-search">
          <Icon name="search" size={23} />
          <input
            ref={search}
            type="search"
            aria-label="Search FAQs"
            placeholder="Search for cutoffs, WhatsApp, credits…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-controls="faq-results"
          />
          {query && (
            <button className="icon-button" onClick={clearSearch} aria-label="Clear search">
              <Icon name="close" />
            </button>
          )}
        </div>
      </header>
      <div className="shell faq-layout">
        <div className="faq-filters" role="group" aria-label="Filter by topic">
          {filters.map(({ id, icon, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={active === id}
              aria-controls="faq-results"
              onClick={() => {
                setActive(id);
                if (results.current && results.current.getBoundingClientRect().top < 0) {
                  results.current.scrollIntoView({ block: "start" });
                }
              }}
            >
              <Icon name={icon} size={19} /> {label}
            </button>
          ))}
        </div>
        <div className="faq-results" id="faq-results" ref={results}>
          <p className="faq-count" role="status">
            {query || active !== "all" ? `${count} ${count === 1 ? "question" : "questions"} found` : ""}
          </p>
          {matches.map(({ id, label, items }) => (
            <section key={id} aria-labelledby={"faq-" + id}>
              <h2 id={"faq-" + id}>{label}</h2>
              <QuestionList items={items} />
            </section>
          ))}
          {!count && (
            <section className="faq-none">
              <h2>No matching questions</h2>
              <p>Try a shorter search or browse all topics.</p>
              <button
                className="text-link"
                onClick={() => {
                  setActive("all");
                  clearSearch();
                }}
              >
                Show all FAQs
              </button>
            </section>
          )}
        </div>
      </div>
      <section className="shell faq-contact">
        <div>
          <h2>Still have a question?</h2>
          <p>
            Email us at{" "}
            <a className="text-link" href={"mailto:" + contact}>
              {contact}
            </a>{" "}
            or ask us during a demo.
          </p>
        </div>
        <button className="button primary" onClick={() => enquire({ kind: "demo" })}>
          <Icon name="calendar" size={19} />
          Book a free demo
        </button>
      </section>
    </main>
  );
}
