import type { CSSProperties } from "react";
import { RegionGate } from "../RegionGate";
import { WatchSection } from "../WatchSection";
import {
  CaseFaq,
  CaseHeading,
  ClosingCall,
  Crumb,
  Glance,
  Takeaways,
} from "../parts";
import type { CaseStudy } from "@/types/caseStudy";

export function VilaasaEstates({ study }: { study: CaseStudy }) {
  return (
    <div className="el-cs" style={{ "--ac": "#27d366" } as CSSProperties}>
      <div className="chero vi">
        <div className="wrap">
          <Crumb name={study.breadcrumb} />
          <CaseHeading text={study.heading} />
        </div>
        <div className="wrap">
          <RegionGate />
          <div className="under">
            <p className="intro">{study.summary}</p>
          </div>
        </div>
      </div>
      <main id="main">
        <section className="sheet cream round">
          <div className="wrap duo top">
            <div>
              <h2>What did Vilaasa Estates need?</h2>
              <p className="lg">
                Vilaasa sells two very different things. In Dubai, it sells
                off-plan homes from developers like EMAAR, DAMAC and Ellington.
                In India, it sells villas, farmland and franchise units. Its
                buyers are investors who compare several options before picking
                up the phone.
              </p>
              <p className="lg">
                They needed one website for both markets without making them
                look like separate brands. The website had to match the quality
                of the homes, display prices in the buyer’s own currency and
                help the sales team receive genuine enquiries instead of fake
                form submissions.
              </p>
            </div>
            <Glance items={study.glance} />
          </div>
        </section>
        <section className="sheet vdk round">
          <div className="wrap">
            <h2>What did EyeLevel do for Vilaasa Estates?</h2>
            <ol className="tower">
              <li className="fl">
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    1
                  </b>
                  <p>
                    Created the brand’s visual style for the website using dark
                    green and black, Playfair headlines, one green accent and
                    aerial video on the first screen.
                  </p>
                </div>
                <div className="pc">
                  <div className="brw dk">
                    <span className="bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      vilaasaestates.com
                    </span>
                    <img
                      src="/case-studies/img/vil-first.webp"
                      width={1340}
                      height={730}
                      alt="The first screen of vilaasaestates.com with aerial video and the line The Luxury of Certainty"
                      loading="lazy"
                    />
                  </div>
                </div>
              </li>
              <li className="fl flip">
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    2
                  </b>
                  <p>
                    Added a region selection on the first screen. Visitors
                    choose International (Dubai) or Domestic (India) and see the
                    relevant listings.
                  </p>
                </div>
                <div className="pc">
                  <div className="brw dk">
                    <span className="bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      vilaasaestates.com
                    </span>
                    <img
                      src="/case-studies/img/vil-region.webp"
                      width={1072}
                      height={586}
                      alt="The region choice on the first screen: Where do you wish to build your legacy?"
                      loading="lazy"
                    />
                  </div>
                </div>
              </li>
              <li className="fl">
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    3
                  </b>
                  <p>
                    Built a custom admin dashboard that lets the Vilaasa team
                    add projects, photos and brochures without depending on a
                    developer. Six Dubai projects and two India projects are
                    live today.
                  </p>
                </div>
                <div className="pc">
                  <div className="brw dk">
                    <span className="bar" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      vilaasaestates.com
                    </span>
                    <img
                      src="/case-studies/img/vil-listings.webp"
                      width={1416}
                      height={770}
                      alt="Live project listings on vilaasaestates.com"
                      loading="lazy"
                    />
                  </div>
                </div>
              </li>
              <li className="fl flip">
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    4
                  </b>
                  <p>
                    Added a currency switch for rupees, US dollars and dirhams,
                    along with a Wealth Projector that shows yield, monthly
                    payout and how it compares with a bank fixed deposit.
                  </p>
                </div>
                <div className="pc">
                  <ul className="coins" aria-hidden="true">
                    <li>₹</li>
                    <li>$</li>
                    <li>AED</li>
                  </ul>
                  <div className="lap">
                    <div className="brw dk">
                      <span className="bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        vilaasaestates.com
                      </span>
                      <img
                        src="/case-studies/img/vil-wealth.webp"
                        width={1334}
                        height={770}
                        alt="The Vilaasa Wealth Projector"
                        loading="lazy"
                      />
                    </div>
                    <div className="brw dk">
                      <span className="bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        vilaasaestates.com
                      </span>
                      <img
                        src="/case-studies/img/vil-fd.webp"
                        width={1320}
                        height={770}
                        alt="A bar chart comparing the projection with a bank fixed deposit"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </li>
              <li className="fl">
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    5
                  </b>
                  <p>
                    Added OTP verification (mobile or email) before visitors can
                    access floor plans and brochures, along with a calendar to
                    book private site visits. The team receives an email alert
                    for every enquiry.
                  </p>
                </div>
                <div className="pc">
                  <div className="lap otp">
                    <div className="brw dk">
                      <span className="bar" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                        vilaasaestates.com
                      </span>
                      <img
                        src="/case-studies/img/vil-visit.webp"
                        width={1076}
                        height={592}
                        alt="The calendar used to book a private site visit"
                        loading="lazy"
                      />
                    </div>
                    <div className="ph1">
                      <img
                        src="/case-studies/img/vil-otp.webp"
                        width={534}
                        height={686}
                        alt="The OTP form shown before floor plans and brochures open"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </li>
              <li className="half">
                <div className="doors" aria-hidden="true">
                  <span>Channel partner portal</span>
                  <span>The Vault</span>
                </div>
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    6
                  </b>
                  <p>
                    Built a channel partner portal for brokers and an investor
                    area called the Vault. Both have separate logins.
                  </p>
                </div>
              </li>
              <li className="half">
                <ul className="pay" aria-hidden="true">
                  <li>Titles</li>
                  <li>Meta descriptions</li>
                  <li>Canonical tags</li>
                  <li>Social sharing tags</li>
                  <li>Sitemap</li>
                  <li>robots.txt</li>
                </ul>
                <div className="tx">
                  <b className="st" aria-hidden="true">
                    7
                  </b>
                  <p>
                    Set up the SEO basics for every page, including individual
                    titles, meta descriptions, canonical tags, social sharing
                    tags, a sitemap and robots.txt.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="sheet limebg round">
          <div className="wrap duo">
            <div className="gsr" aria-hidden="true">
              <p className="gq">
                <svg viewBox="0 0 32 32">
                  <circle cx="14" cy="14" r="9" />
                  <path d="M21 21l8 8" />
                </svg>
                Vilaasa Estates
              </p>
              <p className="g1st">
                <b>1</b>vilaasaestates.com
              </p>
              <p />
              <p />
            </div>
            <div>
              <h2>What changed after launch?</h2>
              <p>
                Search “Vilaasa Estates” on Google today and vilaasaestates.com
                is the first result (checked on 18 December 2026 from Chennai).
                Several other property brands in India use “Vilaasa” or “Vilasa”
                in their names. That makes the top search position for its own
                brand name important.
              </p>
              <p>
                Vilaasa now has one website where it can direct investors from
                calls, WhatsApp and ads. The website also looks as premium as
                the homes the company sells.
              </p>
            </div>
          </div>
        </section>
        <section className="sheet cream round">
          <div className="wrap">
            <h2>Key takeaways</h2>
            <Takeaways items={study.takeaways} />
          </div>
        </section>
        <WatchSection study={study} tone="vdk" />
        <CaseFaq faqs={study.faqs} />
        <ClosingCall study={study} mascot="marshmallow" />
      </main>
    </div>
  );
}
