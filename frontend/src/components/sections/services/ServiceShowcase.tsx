import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Mascot } from "@/components/shared/Mascot";
import { serviceCatalog } from "@/data/serviceCatalog";
import { JumpGame } from "./JumpGame";
import { AddToList } from "./PickList";

const IMG = "/case-studies/img";

/** One service: its picture, what you get, and the two actions. */
function Service({
  slug,
  lead = false,
  heading: Heading = "h3",
  source,
  children,
}: {
  slug: string;
  /** Full width, at the start of a group. */
  lead?: boolean;
  heading?: "h2" | "h3";
  /** Where the picture comes from. */
  source?: ReactNode;
  children: ReactNode;
}) {
  const service = serviceCatalog.find((item) => item.slug === slug);
  if (!service) return null;
  return (
    <article className={lead ? "srv lead" : "srv"} id={slug}>
      {children}
      <div className="cap">
        <Heading>{service.name}</Heading>
        <div>
          <p>{service.whatYouGet}.</p>
          {source && <p className="src">Pictured: {source}</p>}
          <div className="do">
            <AddToList name={service.name} />
            <Link
              className="txtlink"
              href={service.href}
              aria-label={`See details: ${service.name}`}
            >
              See details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

const repeat = (count: number, render: (index: number) => ReactNode) =>
  Array.from({ length: count }, (_, index) => render(index));

const clips = (lengths: number[]) =>
  lengths.map((length, index) => (
    <i key={index} style={{ flex: length } as CSSProperties} />
  ));

function BrowserBar({ address }: { address: string }) {
  return (
    <span>
      <i />
      <i />
      <i />
      <em>{address}</em>
    </span>
  );
}

function Scene({ shape, label }: { shape: string; label: string }) {
  return (
    <div className={`scene ${shape}`}>
      <i className="hill" />
      <i className="hill b" />
      <i className="road" />
      <Mascot
        name="home/plan"
        poster="/home/mascots/plan.webp"
        className="mon"
      />
      <span>{label}</span>
    </div>
  );
}

const Marketing = () => (
  <section className="sheet deep round" id="marketing">
    <div className="wrap">
      <div className="head group">
        <h2>Marketing</h2>
      </div>
      <Service
        slug="performance-marketing"
        lead
        source={
          <>
            <Link href="/case-studies/da-one-sports">
              Da One Sports, Gwalior
            </Link>
            . 1,283 enquiries from one campaign.
          </>
        }
      >
        <div className="im p-ads">
          <div className="toasts" aria-hidden="true">
            {repeat(7, (index) => (
              <div key={index}>
                <i />
                <span>
                  <b>New enquiry</b>Parent, Gwalior
                </span>
              </div>
            ))}
          </div>
          <img
            src={`${IMG}/daone-ad.webp`}
            width={550}
            height={552}
            alt="Meta ad for Da One Sports: Your child belongs here"
            loading="lazy"
          />
        </div>
      </Service>
      <div className="two">
        <Service slug="chatgpt-ads">
          <div
            className="im p-gpt"
            role="img"
            aria-label="Illustration: a shopper asks ChatGPT a question and your ad appears under the answer"
          >
            <div className="q">Which running shoes suit flat feet?</div>
            <div className="a">
              <u />
              <u />
              <u />
            </div>
            <div className="sp">
              <i />
              <span>
                <small>Sponsored</small>
                <b>Your brand</b>
              </span>
              <em>Shop</em>
            </div>
          </div>
        </Service>
        <Service
          slug="social-media-management"
          source={
            <>
              reels for the{" "}
              <Link href="/case-studies/tnpa-social-media">
                Tamil Nadu Pickleball Association
              </Link>
              .
            </>
          }
        >
          <div className="im p-soc">
            <img
              src={`${IMG}/tnpa-reel-launch.webp`}
              width={354}
              height={634}
              alt="TNPPL Season 2 launch and auction reel"
              loading="lazy"
            />
            <img
              src={`${IMG}/tnpa-reel-stars.webp`}
              width={464}
              height={826}
              alt="Stars. Paddles. Action. reel"
              loading="lazy"
            />
            <img
              src={`${IMG}/tnpa-reel-owner.webp`}
              width={354}
              height={634}
              alt="Team owner welcome reel"
              loading="lazy"
            />
          </div>
        </Service>
        <Service
          slug="seo-aeo-geo"
          source={
            <>
              <Link href="/case-studies/vilaasa-estates">Vilaasa Estates</Link>,
              first on Google for its name.
            </>
          }
        >
          <div
            className="im p-seo"
            role="img"
            aria-label="Illustration: Vilaasa Estates is the first result for its name on Google"
          >
            <div className="bar">
              <svg viewBox="0 0 24 24">
                <circle cx="10" cy="10" r="7" />
                <path d="M15.5 15.5L21 21" />
              </svg>
              <span>Vilaasa Estates</span>
            </div>
            <div className="r one">
              <i>1</i>
              <b>vilaasaestates.com</b>
            </div>
            <div className="r">
              <u />
            </div>
            <div className="r">
              <u />
            </div>
          </div>
        </Service>
        <Service
          slug="event-management"
          source="Cavin’s TNPPL Season 2, the 12-team league we ran at Express Avenue Mall."
        >
          <div className="im">
            <img
              src={`${IMG}/tnpa-hero-crowd.webp`}
              width={1700}
              height={956}
              alt="Full crowd on three floors of Express Avenue mall for Cavin’s TNPPL Season 2"
              loading="lazy"
            />
          </div>
        </Service>
      </div>
    </div>
  </section>
);

const AiAndVideo = () => (
  <section className="sheet mid round" id="ai-and-video">
    <div className="wrap">
      <Service slug="ai-video-production" lead heading="h2">
        <div
          className="im p-vid"
          role="img"
          aria-label="Illustration: one film in an editing window, cut to 16:9, 1:1 and 9:16"
        >
          <div className="views">
            <Scene shape="w" label="16:9" />
            <Scene shape="s" label="1:1" />
            <Scene shape="t" label="9:16" />
          </div>
          <div className="tl">
            <div>{clips([3, 2, 4, 2.4])}</div>
            <div className="v">{clips([1.4, 5, 3])}</div>
            <b />
          </div>
        </div>
      </Service>
    </div>
  </section>
);

const Technology = () => (
  <section className="sheet cream round" id="technology">
    <div className="wrap">
      <div className="head group">
        <h2>Technology</h2>
      </div>
      <Service
        slug="web-development"
        lead
        source={
          <>
            <Link href="/case-studies/voso-sports">VOSO Sports</Link> and{" "}
            <Link href="/case-studies/vilaasa-estates">Vilaasa Estates</Link>,
            both built by us.
          </>
        }
      >
        <div className="im p-web">
          <div className="win a">
            <BrowserBar address="vososports.com" />
            <div className="roll">
              <img
                src={`${IMG}/voso-home.webp`}
                width={1428}
                height={760}
                alt="VOSO Sports online store"
                loading="lazy"
              />
              <img
                src={`${IMG}/voso-activity.webp`}
                width={1428}
                height={630}
                alt=""
                loading="lazy"
              />
              <img
                src={`${IMG}/voso-category.webp`}
                width={1428}
                height={470}
                alt=""
                loading="lazy"
              />
            </div>
          </div>
          <div className="win b">
            <BrowserBar address="vilaasaestates.com" />
            <img
              src={`${IMG}/vil-listings.webp`}
              width={1416}
              height={770}
              alt="Vilaasa Estates property listings"
              loading="lazy"
            />
          </div>
        </div>
      </Service>
      <div className="two">
        <Service slug="app-development">
          <div
            className="im p-app"
            role="img"
            aria-label="Illustration: a delivery app on a phone"
          >
            <div className="ph x">
              <div className="scr">
                <b>Good morning</b>
                <div className="g">
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <u />
                <u />
              </div>
            </div>
            <div className="ph">
              <div className="scr">
                <b>On the way</b>
                <div className="mapp">
                  <svg viewBox="0 0 100 70">
                    <path d="M10 60C30 60 25 30 50 32s22-18 40-20" />
                  </svg>
                  <i />
                </div>
                <strong>12 min</strong>
                <em>Track order</em>
              </div>
            </div>
          </div>
        </Service>
        <Service slug="game-development">
          <JumpGame />
        </Service>
        <Service slug="ai-agent-development">
          <div
            className="im p-wa"
            role="img"
            aria-label="Illustration: an AI agent answers a customer on chat and books a visit"
          >
            <p className="in">Is the 2 BHK still available?</p>
            <p className="out">Yes, it is. Want to see it on Saturday at 11?</p>
            <p className="in">Yes please</p>
            <p className="out">Booked. I’ve sent you the location.</p>
          </div>
        </Service>
        <Service slug="custom-software-development">
          <div
            className="im p-crm"
            role="img"
            aria-label="Illustration: a sales board where a deal moves from new to won"
          >
            <div>
              <b>New</b>
              <i />
              <i />
              <i />
            </div>
            <div>
              <b>Talking</b>
              <i />
              <i />
            </div>
            <div className="won">
              <b>Won</b>
              <i />
            </div>
            <i className="mv" />
          </div>
        </Service>
      </div>
    </div>
  </section>
);

const ServiceShowcase = () => (
  <>
    <Marketing />
    <AiAndVideo />
    <Technology />
  </>
);

export default ServiceShowcase;
