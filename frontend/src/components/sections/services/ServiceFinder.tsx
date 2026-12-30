"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Mascot } from "@/components/shared/Mascot";

const PROBLEMS: { problem: string; answer: ReactNode }[] = [
  {
    problem: "“We need more leads this quarter.”",
    answer: (
      <>
        Start with{" "}
        <Link href="/services/performance-marketing">
          performance marketing
        </Link>
        . Add <Link href="/services/chatgpt-ads">ChatGPT ads</Link> if your
        buyers already research in ChatGPT.
      </>
    ),
  },
  {
    problem: "“Our ads are fine but our content is weak.”",
    answer: (
      <>
        <Link href="/services/ai-video-production">AI video production</Link>{" "}
        and{" "}
        <Link href="/services/social-media-management">
          social media management
        </Link>
        .
      </>
    ),
  },
  {
    problem: "“Nobody finds us on Google or in ChatGPT.”",
    answer: (
      <>
        <Link href="/services/seo-aeo-geo">SEO, AEO and GEO</Link>.
      </>
    ),
  },
  {
    problem: "“Our website doesn’t convert.”",
    answer: (
      <>
        <Link href="/services/web-development">Web development</Link>, usually
        alongside{" "}
        <Link href="/services/performance-marketing">
          performance marketing
        </Link>
        .
      </>
    ),
  },
  {
    problem: "“Our sales team can’t keep up with enquiries.”",
    answer: (
      <>
        A{" "}
        <Link href="/services/agentic-ai#lead-generation-agent">
          lead generation agent
        </Link>{" "}
        and an{" "}
        <Link href="/services/agentic-ai#ai-crm-agent">AI CRM agent</Link>.
      </>
    ),
  },
  {
    problem: "“We have a launch or a league coming up.”",
    answer: (
      <>
        <Link href="/services/event-management">Event management</Link>. Back it
        with <Link href="/services/social-media-management">social media</Link>.
      </>
    ),
  },
];

/**
 * One answer is open at a time. Wide screens show it on the card, narrow ones
 * under the problem itself.
 */
const ServiceFinder = () => {
  const [open, setOpen] = useState(0);
  return (
    <section className="sheet cream find">
      <div className="wrap">
        <div className="head">
          <h2>Which service do you need?</h2>
          <p>Start with the business problem you need to solve.</p>
        </div>
        <div className="finder">
          <ul>
            {PROBLEMS.map(({ problem, answer }, index) => (
              <li key={problem} className={index === open ? "open" : undefined}>
                <button
                  type="button"
                  aria-expanded={index === open}
                  onClick={() => setOpen(index)}
                >
                  {problem}
                </button>
                <div className="rep">
                  <p>{answer}</p>
                </div>
              </li>
            ))}
          </ul>
          <aside className="brief">
            <div className="peek">
              <Mascot
                name="home/search"
                poster="/home/mascots/search.webp"
                className="mon"
              />
            </div>
            <div className="ans" role="status">
              <p>{PROBLEMS[open].answer}</p>
            </div>
            <Link className="btn" href="/booking">
              Book a free 30-minute call
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ServiceFinder;
