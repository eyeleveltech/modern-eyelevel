import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import akmal from "@/assets/content/people/akmal_bust_cutout.webp";
import EnhancedFooter from "@/components/layout/EnhancedFooter";
import Header from "@/components/layout/Header";
import { AdmissionCalendar } from "@/components/industries/education/AdmissionCalendar";
import { AdmissionForm } from "@/components/industries/education/AdmissionForm";
import { HeroFilm } from "@/components/industries/education/HeroFilm";
import { InstituteTabs } from "@/components/industries/education/InstituteTabs";
import { Photo } from "@/components/industries/education/Photo";
import { ReadinessCheck } from "@/components/industries/education/ReadinessCheck";
import { Mascot } from "@/components/shared/Mascot";
import { JsonLd } from "@/components/utils/JsonLd";
import { SiteEntitySchema } from "@/components/utils/SiteEntitySchema";
import {
  EDUCATION_URL,
  EDUCATION_WHATSAPP,
  admissionSteps,
  campaigns,
  educationFaqs,
  educationReads,
  educationSeo,
  educationServices,
  honestPoints,
} from "@/data/industries/education";
import {
  ORG_ID,
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/hooks/schemas";
import { buildMetadata } from "@/lib/seo";
import "@/styles/industries.css";

export const metadata: Metadata = buildMetadata({
  ...educationSeo,
  canonical: EDUCATION_URL,
  url: EDUCATION_URL,
});

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${EDUCATION_URL}#service`,
  name: "Education marketing",
  serviceType:
    "Admission marketing for preschools, schools, colleges and coaching institutes",
  url: EDUCATION_URL,
  description: educationSeo.description,
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "India" },
};

export default function EducationPage() {
  return (
    <>
      <SiteEntitySchema />
      <JsonLd
        schema={[
          webPageSchema({
            url: EDUCATION_URL,
            name: educationSeo.title,
            description: educationSeo.description,
          }),
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", url: "https://theeyelevelstudio.com/" },
            { name: "Education", url: EDUCATION_URL },
          ]),
          faqPageSchema(educationFaqs, { url: EDUCATION_URL }),
        ]}
      />
      <Header wide />
      <div className="el-ind">
        <main id="main">
          <div className="hero">
            <div className="wrap g">
              <div className="hero-copy">
                <h1>
                  <span>Education</span> marketing agency in Chennai
                </h1>
                <p>
                  We bring the right families to your campus and follow up until
                  they decide.
                </p>
                <a className="btn" href="#form">
                  Plan my admissions
                </a>
              </div>
              <div className="film">
                <HeroFilm />
              </div>
            </div>
          </div>

          <section className="sheet paper intro">
            <div className="wrap g">
              <h2>An enquiry is only the start</h2>
              <div className="lead">
                <p>
                  EyeLevel Growth Studio is an education marketing agency in
                  Chennai. We run admission campaigns for preschools, schools,
                  colleges and coaching institutes.
                </p>
                <p>
                  A form filled by someone in another city doesn’t fill a
                  seat. A parent who gets no call back won’t visit. So we work
                  on the whole path: the film they watch, the ad they click,
                  the call they get and the day they walk in.
                </p>
              </div>
            </div>
          </section>

          <section className="sheet forest types">
            <div className="wrap">
              <div className="head">
                <h2>What do you run?</h2>
                <p>
                  A preschool and an engineering college can’t use the same
                  campaign. Pick yours.
                </p>
              </div>
              <InstituteTabs />
            </div>
          </section>

          <section className="sheet paper lost">
            <div className="wrap">
              <div className="head">
                <h2>Where do admissions get lost?</h2>
                <p>
                  Usually after the enquiry comes in. Here is what we look at
                  in each step.
                </p>
              </div>
              <ol className="steps">
                {admissionSteps.map(({ name, wrong, fix }) => (
                  <li key={name}>
                    <h3>{name}</h3>
                    <dl>
                      <div>
                        <dt>What often goes wrong</dt>
                        <dd>{wrong}</dd>
                      </div>
                      <div>
                        <dt>What we do</dt>
                        <dd>{fix}</dd>
                      </div>
                    </dl>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="sheet lime cal">
            <div className="wrap">
              <div className="head">
                <h2>When should admission marketing start?</h2>
                <p>
                  Before families start comparing. This is the usual pattern for
                  institutes that open in June. Your dates may be different, so
                  we plan backwards from them.
                </p>
              </div>
              <AdmissionCalendar />
            </div>
          </section>

          <section className="sheet paper camps">
            <div className="wrap">
              <div className="head">
                <h2>Campaigns for each part of the year</h2>
                <p>
                  You don’t need all of these. We pick the ones that suit your
                  seats and your dates.
                </p>
              </div>
              <ul>
                {campaigns.map(({ id, name, text }) => (
                  <li key={id}>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sheet forest does">
            <div className="wrap g">
              <div className="side">
                <h2>What does EyeLevel do for education brands?</h2>
                <p>Take everything, or only the part you’re missing.</p>
                <Photo
                  name="filming-infrastructure"
                  alt="Film crew shooting inside a college library"
                  sizes="(max-width: 900px) 92vw, 460px"
                />
              </div>
              <ul>
                {educationServices.map(({ name, text, links }) => (
                  <li key={name}>
                    <h3>{name}</h3>
                    <p>{text}</p>
                    {links.length > 0 && (
                      <p className="links">
                        {links.map(({ label, href }) => (
                          <Link key={href} href={href}>
                            {label}
                          </Link>
                        ))}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sheet paper roads">
            <div className="wrap">
              <div className="head">
                <h2>Seen on the road, then on the phone</h2>
                <p>
                  A parent passes your hoarding in the morning. At night your ad
                  comes up with the same line and the same picture, and now they
                  remember you. We plan both together, and give each hoarding
                  its own QR code or number so you know if it worked.
                </p>
              </div>
              <div className="gallery">
                <figure className="hoarding">
                  <Photo
                    name="outdoor-hoarding"
                    alt="Hoarding on a Chennai road for a sample college"
                    sizes="(max-width: 620px) 92vw, 62vw"
                  />
                  <figcaption>Hoarding</figcaption>
                </figure>
                <figure className="phone-ad">
                  <img
                    src="/education/phone-ad.webp"
                    width={600}
                    height={729}
                    alt="The same sample college campaign adapted for a phone"
                    loading="lazy"
                  />
                  <figcaption>Phone ad</figcaption>
                </figure>
                <figure>
                  <Photo
                    name="bus-back"
                    alt="Bus back panel for a sample college"
                    sizes="(max-width: 620px) 46vw, 30vw"
                  />
                  <figcaption>Bus back</figcaption>
                </figure>
                <figure>
                  <Photo
                    name="digital-display"
                    alt="Digital screen outside a Chennai station for a sample college"
                    sizes="(max-width: 620px) 46vw, 30vw"
                  />
                  <figcaption>Digital display</figcaption>
                </figure>
              </div>
              <p className="note">
                The campus pictures are AI-made samples. Aranya Crest is a
                made-up college, not a client.
              </p>
            </div>
          </section>

          <section className="sheet lime proof">
            <div className="wrap">
              <h2>What have we done that’s close to this?</h2>
              <div className="case">
                <img
                  src="/case-studies/img/daone-ad.webp"
                  width={550}
                  height={552}
                  alt="Da One Sports ad with Shikhar Dhawan and young cricketers"
                  loading="lazy"
                />
                <div>
                  <p>
                    Da One Sports is Shikhar Dhawan’s cricket academy for
                    children. It isn’t a school, but the job was similar:
                    parents had to trust a new place with their child.
                  </p>
                  <p className="stat">
                    <b>57%</b> lower cost for each confirmed local enquiry
                  </p>
                  <p>
                    The first campaign in Gwalior looked good until we counted
                    only families who live there. We changed the targeting and
                    the ads around local parents. In May 2026 the campaign
                    brought 1,283 enquiries, and 1,142 of them confirmed they
                    were from Gwalior.
                  </p>
                  <Link className="txtlink" href="/case-studies/da-one-sports">
                    Read the case study
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="sheet paper why">
            <div className="wrap">
              <h2>Why EyeLevel?</h2>
              <div className="g">
                <div className="person">
                  <div className="portrait">
                    <img
                      src={akmal}
                      width={880}
                      height={880}
                      alt="Akmal Rahman, Co-Founder of EyeLevel Growth Studio"
                      loading="lazy"
                    />
                  </div>
                  <div>
                    <h3>Akmal has worked on your side</h3>
                    <p>
                      Akmal Rahman spent 15 years on the client side in
                      marketing, including work with Kido International and
                      Amelio Early Education.
                    </p>
                  </div>
                </div>
                <div className="reasons">
                  <div>
                    <h3>One team does it all</h3>
                    <p>
                      The people who film your campus sit with the people who
                      run your ads, book your hoardings and build your WhatsApp
                      bot.
                    </p>
                  </div>
                  <div>
                    <h3>We look past the enquiry</h3>
                    <p>
                      A long list of leads means little if nobody visits. We
                      talk to you about visits and admissions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="sheet forest ready">
            <ReadinessCheck />
          </section>

          <section className="sheet lime honest">
            <div className="wrap">
              <h2>What we’ll tell you before we start</h2>
              <ul>
                {honestPoints.map(({ name, text }) => (
                  <li key={name}>
                    <h3>{name}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="sheet paper faq" id="questions">
            <div className="wrap g">
              <div className="faq-copy">
                <h2>Questions institutes ask us</h2>
                <a className="txtlink" href="#form">
                  Plan my admissions
                </a>
              </div>
              <div>
                {educationFaqs.map(({ question, answer }, index) => (
                  <details key={question} open={index === 0}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="sheet enquire" id="form">
            <div className="wrap">
              <h2>Tell us about your admissions</h2>
              <div className="g">
                <div className="txt">
                  <p>
                    Tell us what you run and which seats you want to fill. We’ll
                    come back with ideas and a quote.
                  </p>
                  <p>
                    Prefer WhatsApp?{" "}
                    <a
                      href={EDUCATION_WHATSAPP}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      +91 97890 99499
                    </a>
                    <br />
                    Or <Link href="/booking">book a free 30-minute call</Link>.
                  </p>
                  <div className="waver" aria-hidden="true">
                    <Mascot
                      name="home/wave"
                      poster="/home/mascots/wave.webp"
                      className="absolute inset-0"
                    />
                  </div>
                </div>
                <AdmissionForm />
              </div>
            </div>
          </section>

          <nav className="deep reads" aria-labelledby="education-related">
            <div className="wrap">
              <h2 id="education-related">Read next</h2>
              <ul>
                {educationReads.map(({ label, href }) => (
                  <li key={href}>
                    <Link href={href}>
                      {label}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </main>
      </div>
      <EnhancedFooter showCTA={false} showMascots={false} />
    </>
  );
}
