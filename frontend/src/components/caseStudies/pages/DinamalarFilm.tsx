import type { CSSProperties } from "react";
import { AgeSlider } from "../AgeSlider";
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

export function DinamalarFilm({ study }: { study: CaseStudy }) {
  return (
    <div className="el-cs" style={{ "--ac": "#f0b24a" } as CSSProperties}>
      <div className="chero di">
        <div className="wrap hg">
          <div>
            <Crumb name={study.breadcrumb} />
            <CaseHeading text={study.heading} />
            <p className="intro">{study.summary}</p>
          </div>
          <div className="env">
            <div className="stamp">
              <img
                src="/case-studies/img/din-stamp.webp"
                width={318}
                height={377}
                alt="The India Post commemorative stamp with a painting of T.V. Ramasubbaiyer"
                loading="eager"
              />
            </div>
            <svg className="mark" viewBox="0 0 200 120" aria-hidden="true">
              <circle cx="60" cy="60" r="52" />
              <circle cx="60" cy="60" r="38" />
              <path d="M112 34q14-10 28 0t28 0 28 0M114 52q14-10 28 0t28 0 28 0M114 70q14-10 28 0t28 0 28 0M112 88q14-10 28 0t28 0 28 0" />
            </svg>
          </div>
        </div>
      </div>
      <main id="main">
        <section className="sheet paper round">
          <div className="wrap duo top">
            <div>
              <h2>What did Dinamalar ask for?</h2>
              <p>
                Dinamalar was turning 75. For the celebration, they wanted a
                film on their founder, T.V. Ramasubbaiyer, and the journey of
                building the paper from the first edition to today.
              </p>
              <p>
                The story covers more than three decades of one man’s life. It
                needed to feel like a real period film, not a slideshow of old
                photos.
              </p>
            </div>
            <Glance items={study.glance} />
          </div>
          <div className="wrap duo sp">
            <figure className="still">
              <img
                src="/case-studies/img/din-lantern.webp"
                width={640}
                height={360}
                alt="The founder as a young man, reading by lantern light, in black and white"
                loading="lazy"
              />
            </figure>
            <div>
              <h2>What made this hard?</h2>
              <p>
                We had almost nothing to work with. There were only a couple of
                photographs of him, and none were good enough to use. The best
                reference was a painting made for his India Post commemorative
                stamp.
              </p>
              <p className="ask">
                So the question was simple. How do you make a man act in a
                23-minute film when all you have is one painted face?
              </p>
            </div>
          </div>
        </section>
        <section className="sheet film round">
          <div className="wrap">
            <h2>How did we make it?</h2>
            <AgeSlider />
            <div className="shots">
              <article className="side2">
                <figure className="reel">
                  <img
                    src="/case-studies/img/din-type.webp"
                    width={640}
                    height={360}
                    alt="Typesetters at work under bare bulbs while the founder looks on"
                    loading="lazy"
                  />
                </figure>
                <div>
                  <h3>Mapped him into every scene.</h3>
                  <p>
                    Using Seedance, we character-mapped that face so he looks
                    like the same person in every shot.
                  </p>
                </div>
              </article>
              <article className="big">
                <div className="two">
                  <figure className="reel">
                    <img
                      src="/case-studies/img/din-steam.webp"
                      width={640}
                      height={360}
                      alt="A steam train pulling into a station"
                      loading="lazy"
                    />
                  </figure>
                  <figure className="reel">
                    <img
                      src="/case-studies/img/din-train.webp"
                      width={640}
                      height={360}
                      alt="The founder and a fellow passenger in a wooden railway bogie"
                      loading="lazy"
                    />
                  </figure>
                </div>
                <div>
                  <h3>Researched every decade.</h3>
                  <p>
                    For each scene we checked how things really looked at the
                    time. When he travels from Tirunelveli to Chennai in 1965,
                    we looked up what that train and its bogie were like. The
                    same went for the clothes, the streets, the presses, the
                    telephones and the letters.
                  </p>
                </div>
              </article>
              <article>
                <figure className="reel">
                  <img
                    src="/case-studies/img/din-press.webp"
                    width={640}
                    height={360}
                    alt="The printing press in colour, with the founder walking between the machines"
                    loading="lazy"
                  />
                </figure>
                <div>
                  <h3>Aged him slowly.</h3>
                  <p>
                    The film runs across 30 to 35 years of his life. Using the
                    approved age sheet, his face changes a little in every
                    decade, from a young man to an old one, and we built all of
                    it without a single reference photo.
                  </p>
                </div>
              </article>
              <article>
                <figure className="reel">
                  <img
                    src="/case-studies/img/din-readers.webp"
                    width={640}
                    height={360}
                    alt="An old reader and a young reader, each with the same newspaper"
                    loading="lazy"
                  />
                </figure>
                <div>
                  <h3>Edited it into one film.</h3>
                  <p>
                    Black and white for the early years, colour as the paper
                    grows, and a final scene that brings an old reader and a
                    young reader to the same newspaper.
                  </p>
                </div>
              </article>
            </div>
            <p className="days">
              The project took about 25 days from start to finish.
            </p>
          </div>
        </section>
        <section className="sheet limebg round">
          <div className="wrap duo top">
            <h2>Where was it shown?</h2>
            <div className="bigp">
              <p>
                The film was screened at Dinamalar’s 75th anniversary
                celebration at Valluvar Kottam, Chennai, in September 2026. Vice
                President of India C.P. Radhakrishnan attended the event and
                released a commemorative postage stamp marking 75 years of
                Dinamalar. Press coverage:{" "}
                <a
                  href="https://www.dtnext.in/news/tamilnadu/cp-radhakrishnan-hails-dinamalars-role-at-postage-release"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DT Next
                </a>
                ,{" "}
                <a
                  href="https://pib.gov.in/PressReleasePage.aspx?PRID=2307008"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  PIB
                </a>
                ,{" "}
                <a
                  href="https://ddnews.gov.in/en/vice-president-radhakrishnan-releases-commemorative-postage-stamp-marking-dinamalars-75th-anniversary/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  DD News
                </a>
                .
              </p>
              <p>
                It was an honour for us to tell this story. We thank Dinamalar
                for trusting us with it.
              </p>
            </div>
          </div>
        </section>
        <section className="sheet paper round">
          <div className="wrap">
            <h2>Key takeaways</h2>
            <Takeaways items={study.takeaways} />
          </div>
        </section>
        <WatchSection study={study} tone="film" />
        <CaseFaq faqs={study.faqs} />
        <ClosingCall study={study} mascot="wave" />
      </main>
    </div>
  );
}
