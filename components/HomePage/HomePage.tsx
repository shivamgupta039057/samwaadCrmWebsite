"use client";

import Image from "next/image";
import { CollegeExplorer, RankComparison } from "../CollegeExplorer";
import { HomeFAQ } from "../FAQ";
import Reviews from "../Reviews";
import { ChoiceSpotlight } from "../ProductPages";
import { Icon } from "../Icon";
import { sources } from "../catalog";
import { useEnquiry } from "../SiteShell";
import Dashboard from "./Dashboard";
import ProductTour from "./ProductTour";

export default function HomePage() {
  const enquire = useEnquiry();
  return (
    <main id="main">
      <section className="hero">
        <div className="campus" aria-hidden="true" />
        <div className="hero-copy">
          <div className="kicker">
            <Icon name="cap" size={19} />
            Built for NEET counselling teams
          </div>
          <h1>
            From first enquiry
            <br />
            to <span>final admission.</span>
          </h1>
          <p>
            Manage leads, compare college cutoffs and auto-fill MCC choices with Samvaad’s CRM, counselling
            software and browser extension.
          </p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => enquire({ kind: "demo" })}>
              <Icon name="calendar" size={19} />
              Book a free demo
            </button>
            <a className="button secondary" href="#products">
              <Icon name="play" size={20} />
              See how it works
            </a>
          </div>
        </div>
        <Dashboard />
      </section>

      <ProductTour />

      <section className="integrations" id="integrations">
        <div className="shell">
          <div className="section-intro">
            <span className="overline">CRM integrations</span>
            <h2>One inbox for every enquiry</h2>
            <p>Follow up with students in the CRM, wherever they first reach out.</p>
          </div>
          <div className="channel-row">
            {sources.map((s) => (
              <article key={s.logo}>
                <Image src={"/marks/" + s.logo + ".svg"} width={40} height={40} alt="" />
                <h3>{s.name}</h3>
                <p>{s.description}</p>
              </article>
            ))}
          </div>
          <div className="under-link">
            <a className="text-link" href="/integrations/">
              Explore all integrations
            </a>
          </div>
        </div>
      </section>

      <CollegeExplorer />
      <RankComparison />
      <ChoiceSpotlight />
      <Reviews />
      <HomeFAQ />
      <section className="shell closing">
        <div>
          <div className="closing-copy">
            <h2>See Samvaad in action</h2>
            <p>
              Bring a counselling scenario from your team. We’ll walk through it with the products you choose.
            </p>
            <button className="button" onClick={() => enquire({ kind: "demo" })}>
              <Icon name="calendar" size={19} />
              Book a free demo
            </button>
          </div>
          <Image
            src="/counsellor.webp"
            width={1152}
            height={768}
            alt="A counsellor discussing college options with a student"
          />
        </div>
      </section>
    </main>
  );
}
