"use client";

import { useState } from "react";
import Link from "next/link";
import { Mascot } from "@/components/shared/Mascot";
import { serviceGroups, servicesInGroup, starService } from "@/data/serviceCatalog";
import s from "./Home.module.css";

const WHATSAPP_URL = "https://wa.me/919789099499";

const groups = [
  { title: "AI agents", services: [starService] },
  ...serviceGroups.map((title) => ({ title, services: servicesInGroup(title) })),
];
const allServices = groups.flatMap((group) => group.services.map((service) => service.name));

/** Ticked services become a WhatsApp message. Nothing is stored or sent from the page. */
const ServicesSection = () => {
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set());
  const names = allServices.filter((name) => picked.has(name));
  const count = names.length;
  const hasAll = count === allServices.length;

  const toggle = (name: string) =>
    setPicked((current) => {
      const next = new Set(current);
      if (!next.delete(name)) next.add(name);
      return next;
    });

  const title = !count
    ? "Your brief"
    : hasAll
      ? `The lot. All ${count}.`
      : `Your brief: ${count} ${count === 1 ? "thing" : "things"}`;
  const message = `Hi EyeLevel, I need help with:\n- ${names.join("\n- ")}`;

  return (
    <section id="services" className={`${s.sheet} ${s.cream}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <h2>What does EyeLevel do?</h2>
          <p>
            EyeLevel Growth Studio is a digital marketing agency in Chennai that
            also builds the tech behind the marketing. We do 12 things. Pick one
            or hand us the lot.
          </p>
        </div>

        <div className={s.pick}>
          <div>
            {groups.map((group) => (
              <div key={group.title} className={s.group}>
                <h3>{group.title}</h3>
                <ul>
                  {group.services.map(({ name, summary, href }) => (
                    <li key={name}>
                      <label>
                        <input
                          type="checkbox"
                          checked={picked.has(name)}
                          onChange={() => toggle(name)}
                        />
                        <span className={s.tick} aria-hidden="true" />
                        <span>
                          <b>{name}</b>
                          <span className={s.summary}>{summary}</span>
                        </span>
                      </label>
                      <Link href={href} aria-label={`Details: ${name}`} className={s.details}>
                        Details
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {count > 0 ? (
              <div className={s.pickbar}>
                <span>{count} picked</span>
                <a href="#brief" className={s.btn}>
                  See your brief
                </a>
              </div>
            ) : null}
          </div>

          <aside id="brief" aria-label="Your brief" className={s.brief}>
            <div className={s.peek}>
              <Mascot name="home/stare" poster="/home/mascots/stare.webp" />
            </div>
            <h3 role="status">{title}</h3>
            {count ? (
              <ul>
                {(hasAll
                  ? ["Ads, social, SEO, events, video, websites, apps, games, agents and software."]
                  : names
                ).map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
            ) : (
              <p className={s.hint}>
                Tick what you need help with. It becomes a WhatsApp message you
                can check before you send it.
              </p>
            )}
            <a
              href={count ? `${WHATSAPP_URL}?text=${encodeURIComponent(message)}` : WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={s.btn}
            >
              {count ? "Send this on WhatsApp" : "WhatsApp us"}
            </a>
            <div className={s.row}>
              <button
                type="button"
                onClick={() => setPicked(new Set(count ? [] : allServices))}
              >
                {count ? "Clear all" : "Hand us the lot"}
              </button>
              <Link href="/booking">Book a call instead</Link>
            </div>
          </aside>
        </div>

        <p className={s.all}>
          <Link href="/services" className={s.txtlink}>
            See all services
          </Link>
        </p>
      </div>
    </section>
  );
};

export default ServicesSection;
