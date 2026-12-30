import Link from "next/link";
import { Mascot } from "@/components/shared/Mascot";
import type { FaqEntry } from "@/hooks/schemas";
import type { CaseStudy } from "@/types/caseStudy";

export const WHATSAPP_URL = "https://wa.me/919789099499";

export function Crumb({ name }: { name: string }) {
  return (
    <p className="crumb">
      <Link href="/case-studies">Case studies</Link>
      <span aria-hidden="true">/</span>
      {name}
    </p>
  );
}

/** Shows the part before the colon as the big line. */
export function CaseHeading({ text }: { text: string }) {
  const split = text.indexOf(": ");
  return (
    <h1>
      <span className="big">{text.slice(0, split + 1)}</span>{" "}
      <span>{text.slice(split + 2)}</span>
    </h1>
  );
}

export function Glance({ items = [] }: { items: CaseStudy["glance"] }) {
  return (
    <dl className="glance">
      {items.map(({ label, value, href }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {value}
              </a>
            ) : (
              value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Takeaways({ items = [] }: { items: CaseStudy["takeaways"] }) {
  return (
    <ul className="take">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function CaseFaq({
  heading = "FAQ",
  faqs,
}: {
  heading?: string;
  faqs: FaqEntry[];
}) {
  return (
    <section className="sheet cream round faq" id="questions">
      <div className="wrap g">
        <div className="side">
          <h2>{heading}</h2>
        </div>
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCall({
  study,
  mascot,
  linksLabel = "Services used",
}: {
  study: CaseStudy;
  /** Name of the animation and of its still picture. */
  mascot: string;
  linksLabel?: string;
}) {
  return (
    <section className="sheet round call" id="call">
      <div className="wrap g">
        <div className="txt">
          <h2>{study.cta.heading}</h2>
          {study.cta.line && <p>{study.cta.line}</p>}
          <div className="acts">
            <Link className="btn" href="/contact">
              {study.cta.button}
            </Link>
            <a
              className="txtlink"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
          </div>
          <div className="rel">
            <h3>{linksLabel}</h3>
            <ul>
              {study.servicesUsed.map(({ label, href }) => (
                <li key={label}>
                  {href ? <Link href={href}>{label}</Link> : label}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Mascot
          name={`home/${mascot}`}
          poster={`/home/mascots/${mascot}.webp`}
          className="mon"
        />
      </div>
    </section>
  );
}
