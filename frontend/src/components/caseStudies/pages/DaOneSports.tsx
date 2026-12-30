import type { CSSProperties } from "react";
import Link from "next/link";
import { LeadSift } from "../LeadSift";
import { CaseFaq, ClosingCall, Crumb } from "../parts";
import type { CaseStudy } from "@/types/caseStudy";

export function DaOneSports({ study }: { study: CaseStudy }) {
  return (
    <div className="el-cs" style={{ "--ac": "#ffd21f" } as CSSProperties}>
      <div className="chero da">
        <div className="wrap hg">
          <div>
            <Crumb name={study.breadcrumb} />
            <img
              className="logo1"
              src="/case-studies/img/daone-logo.webp"
              width={500}
              height={259}
              alt="Da One Sports, an initiative by Shikhar Dhawan"
              loading="eager"
            />
            <p className="tag">Performance marketing · Meta lead generation</p>
            <h1>{study.heading}</h1>
            <p className="intro">{study.summary}</p>
            <div className="acts">
              <Link className="btn" href="/contact">
                Book a lead quality review
              </Link>
            </div>
          </div>
          <LeadSift />
        </div>
        <div className="wrap">
          <ul className="nums strip">
            <li>
              <b>57% lower</b>
              <span>Cost per confirmed Gwalior-based enquiry</span>
            </li>
            <li>
              <b>68% to 96%</b>
              <span>Parents who said their child is based in Gwalior</span>
            </li>
            <li>
              <b>1,283</b>
              <span>Enquiries from the May 2026 launch campaign</span>
            </li>
          </ul>
        </div>
      </div>
      <main id="main">
        <section className="sheet cream round">
          <div className="wrap duo">
            <div>
              <h2>A national name with a local centre to fill</h2>
              <p>
                Da One Sports is the youth coaching company founded by former
                India cricketer Shikhar Dhawan. In April 2026 it launched its
                first High Performance Centre at Aditya World School in Gwalior,
                Madhya Pradesh, with former India wicketkeeper Saba Karim as
                technical director.
              </p>
              <p>
                The founder’s name travels across the country, but a coaching
                centre earns from children who train there week after week. Its
                market is limited to families who can fit the travel into their
                routine. EyeLevel’s job was to turn national attention into
                enquiries the Gwalior centre could use, covering planning,
                targeting, ad copy, lead forms and reporting.
              </p>
            </div>
            <figure className="ph">
              <img
                src="/case-studies/img/daone-ground.webp"
                width={933}
                height={700}
                alt="Young cricketers in whites sitting on the turf at a Da One Sports training session"
                loading="lazy"
              />
            </figure>
          </div>
          <div className="wrap duo flip sp">
            <div className="tally" aria-hidden="true">
              <p>
                <b>153</b>
                <span>said yes, based in Gwalior</span>
              </p>
              <p>
                <b>72</b>
                <span>said no</span>
              </p>
            </div>
            <div>
              <h2>The dashboard was reporting the wrong success</h2>
              <p>
                Da One’s earlier advertising had produced enquiries, but the
                calling team kept hearing the same objection: parents admired
                the academy and could not manage the travel. Our own trial
                campaign in April met the same resistance. It delivered 225
                leads, and on volume alone it would have passed most weekly
                reviews without a question.
              </p>
              <p>
                The commercial picture was weaker. Every enquiry from another
                city took up the calling team’s time with little chance of an
                admission, and running more of the same ads would have added to
                that list.
              </p>
            </div>
          </div>
        </section>
        <section className="sheet limebg round">
          <div className="wrap">
            <div className="head">
              <h2>What our investigation revealed</h2>
              <p>
                We went through the lead data and calling remarks, then spoke to
                the parents who had turned the academy down over distance.
              </p>
            </div>
            <ol className="finds">
              <li>
                <b className="n" aria-hidden="true">
                  1
                </b>
                <div>
                  <h3>A third of the leads came from outside the market.</h3>
                  <p>
                    The form asked whether the child was based in Gwalior, and
                    72 of 225 parents said no. The dashboard counted all 225 as
                    results, while the centre had 153 families in its own city.
                  </p>
                </div>
              </li>
              <li>
                <b className="n" aria-hidden="true">
                  2
                </b>
                <div>
                  <h3>
                    The location settings were reaching interest as well as
                    residence.
                  </h3>
                  <p>
                    The ads could reach people with an interest in Gwalior along
                    with those living there. Calling remarks listed children in
                    Bhopal, Indore, Agra, Jabalpur and Jammu.
                  </p>
                </div>
              </li>
              <li>
                <b className="n" aria-hidden="true">
                  3
                </b>
                <div>
                  <h3>
                    Local parents had a smaller idea of “nearby” than our plan
                    did.
                  </h3>
                  <p>
                    The trial covered the city and a wide belt around it. In
                    this tier 2 city, the parents we spoke to preferred an
                    academy close to home. A Gwalior address alone did not make
                    a family a likely admission.
                  </p>
                </div>
              </li>
              <li>
                <b className="n" aria-hidden="true">
                  4
                </b>
                <div>
                  <h3>The offer suited a one-day occasion.</h3>
                  <p>
                    All three trial ads used one poster for a single event on 29
                    April, with 75 places and a chance to meet Shikhar Dhawan.
                    The venue sat in small type at the bottom. Our reading is
                    that a family may travel once to meet a cricketer, but
                    regular coaching is a different decision.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="sheet mid round">
          <div className="wrap">
            <div className="head">
              <h2>
                The strategy: keep the parent, change the place and the promise
              </h2>
              <p>
                Nothing in the findings suggested we were addressing the wrong
                kind of parent. Both campaigns therefore used the same audience:
                adults aged 30 to 50, with parenting interests and school-age
                children.
              </p>
            </div>
            <div className="duo strat">
              <div className="map" aria-hidden="true">
                <span className="wide" />
                <span className="tight" />
                <svg viewBox="0 0 40 52">
                  <path d="M20 1C9 1 1 9 1 20c0 13 19 31 19 31s19-18 19-31C39 9 31 1 20 1z" />
                  <circle cx="20" cy="19" r="7" />
                </svg>
                <em className="l1">April trial area</em>
                <em className="l2">May launch area</em>
              </div>
              <div>
                <h3>Geography came first.</h3>
                <p>
                  In Meta’s current setup, age and interests act as suggestions
                  the system can look beyond, while location is a firm limit.
                </p>
                <h3 className="nx">The promise came next.</h3>
                <p>
                  The creative had to present a place their child could belong
                  to, with the location visible before they enquired.
                </p>
                <p className="after">
                  We kept the same three form questions on age group, location
                  and interest in professional coaching, so the two campaigns
                  could be compared on equal terms.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sheet cream round">
          <div className="wrap">
            <h2>How we implemented it</h2>
            <div className="four">
              <div>
                <h3>Targeting.</h3>
                <p>
                  The trial had covered Gwalior as a whole city with a wide
                  radius. The launch was centred on a single point inside the
                  city, with a smaller area around it. Meta’s estimated audience
                  went from 11 to 12 lakh people to about 3.8 to 4.5 lakh.
                </p>
              </div>
              <div>
                <h3>Campaign structure.</h3>
                <p>
                  The trial ran three versions of one poster in a single ad set.
                  The launch used two, which kept the later admissions push
                  separate from the main launch.
                </p>
              </div>
              <div>
                <h3>Creative sequence.</h3>
                <p>
                  The photograph opened the campaign on 2 May, Hindi and English
                  films joined it from 11 May, and an admissions film ran from
                  22 to 24 May.
                </p>
              </div>
              <div>
                <h3>Calling feedback.</h3>
                <p>
                  Call outcomes were recorded against each ad’s leads. For the
                  admissions film, 68 of 206 recorded leads were marked as
                  interested, and 41 of those parents said they intended to
                  visit.
                </p>
              </div>
            </div>
            <div className="may" aria-hidden="true">
              <p>May 2026</p>
              <ol>
                <li style={{ "--a": 2 } as CSSProperties}>
                  <b>2 May</b>Photograph
                </li>
                <li style={{ "--a": 11 } as CSSProperties}>
                  <b>11 May</b>Hindi and English films
                </li>
                <li style={{ "--a": 22, "--z": 24 } as CSSProperties}>
                  <b>22 to 24 May</b>Admissions film
                </li>
              </ol>
            </div>
          </div>
        </section>
        <section className="sheet deep round">
          <div className="wrap">
            <div className="duo onep">
              <div>
                <h2>One photograph outperformed three films</h2>
                <p>
                  The lead creative showed Shikhar Dhawan in a selfie with a
                  crowd of young cricketers, under the line “Your child belongs
                  here”. Directly below came the centre, the city and the age
                  group. Dhawan was still in the frame, but the child had become
                  the subject, and Gwalior had moved from the footer to the
                  headline block.
                </p>
              </div>
              <figure className="advert">
                <img
                  src="/case-studies/img/daone-ad.webp"
                  width={550}
                  height={552}
                  alt="The May ad: Shikhar Dhawan in a selfie with young cricketers under the line Your child belongs here"
                  loading="lazy"
                />
              </figure>
            </div>
            <div className="tw bars">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Creative</th>
                    <th scope="col">Enquiries</th>
                    <th scope="col">Click rate</th>
                    <th scope="col">Gwalior-based</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Photograph: “Your child belongs here”</th>
                    <td data-l="Enquiries" className="barc">
                      <span style={{ "--w": "100.0%" } as CSSProperties}>
                        <i />
                      </span>
                      <b>637</b>
                    </td>
                    <td data-l="Click rate">1.75%</td>
                    <td data-l="Gwalior-based">97%</td>
                  </tr>
                  <tr>
                    <th scope="row">Admissions film, 36 seconds</th>
                    <td data-l="Enquiries" className="barc">
                      <span style={{ "--w": "32.5%" } as CSSProperties}>
                        <i />
                      </span>
                      <b>207</b>
                    </td>
                    <td data-l="Click rate">1.26%</td>
                    <td data-l="Gwalior-based">92%</td>
                  </tr>
                  <tr>
                    <th scope="row">Hindi film, 43 seconds</th>
                    <td data-l="Enquiries" className="barc">
                      <span style={{ "--w": "43.5%" } as CSSProperties}>
                        <i />
                      </span>
                      <b>277</b>
                    </td>
                    <td data-l="Click rate">1.85%</td>
                    <td data-l="Gwalior-based">94%</td>
                  </tr>
                  <tr>
                    <th scope="row">English film, 38 seconds</th>
                    <td data-l="Enquiries" className="barc">
                      <span style={{ "--w": "25.4%" } as CSSProperties}>
                        <i />
                      </span>
                      <b>162</b>
                    </td>
                    <td data-l="Click rate">1.26%</td>
                    <td data-l="Gwalior-based">97%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="three">
              <div>
                <h3>What we observed.</h3>
                <p>
                  The photograph produced half of all enquiries and was the most
                  efficient of the four. The Hindi film earned the highest click
                  rate but did not convert as efficiently, which is why we do
                  not pick winners on clicks. Between the two launch films,
                  Hindi was more efficient than English.
                </p>
              </div>
              <div>
                <h3>What may explain it.</h3>
                <p>
                  The photograph makes its case in a second: a known face,
                  children of the same age, a city and an invitation. Hindi may
                  simply be closer to how Gwalior families talk at home. We
                  would test both ideas again before treating them as rules.
                </p>
              </div>
              <div>
                <h3>What it told us about demand.</h3>
                <p>
                  The April trial was for ages 8 to 14. The May photograph
                  invited children from age six, and across the campaign 29% of
                  parents who answered chose the 5 to 8 group.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sheet yel round">
          <div className="wrap">
            <h2>The outcome: more enquiries from the right city</h2>
            <div className="pbs" aria-hidden="true">
              <div className="pb">
                <p>Gwalior-based share of answers</p>
                <div style={{ "--w": "68%" } as CSSProperties}>
                  <span />
                  <b>68%</b>
                  <em>Trial</em>
                </div>
                <div className="hi" style={{ "--w": "96%" } as CSSProperties}>
                  <span />
                  <b>96%</b>
                  <em>Launch</em>
                </div>
              </div>
              <div className="pb">
                <p>Clicks that became an enquiry</p>
                <div style={{ "--w": "11%" } as CSSProperties}>
                  <span />
                  <b>10.9%</b>
                  <em>Trial</em>
                </div>
                <div className="hi" style={{ "--w": "19%" } as CSSProperties}>
                  <span />
                  <b>19.4%</b>
                  <em>Launch</em>
                </div>
              </div>
            </div>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Trial, April 2026</th>
                    <th scope="col">Launch, May 2026</th>
                    <th scope="col">Change</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Gwalior-based share of answers</th>
                    <td data-l="Trial, April 2026">68% (153 of 225)</td>
                    <td data-l="Launch, May 2026">96% (1,142 of 1,191)</td>
                    <td data-l="Change">28 points higher</td>
                  </tr>
                  <tr>
                    <th scope="row">Clicks that became an enquiry</th>
                    <td data-l="Trial, April 2026">10.9%</td>
                    <td data-l="Launch, May 2026">19.4%</td>
                    <td data-l="Change">8.5 points higher</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="cols">
              <p>
                Both measures moved in the right direction together. More of the
                people who clicked went on to enquire, and nearly all of those
                who answered were in the right city. That is what brought the
                cost per confirmed local enquiry down by 57% and gave Da One’s
                team 1,142 confirmed Gwalior families to speak to.
              </p>
              <p>
                Targeting, offer, creative, scale and duration all changed
                between the campaigns, so we read this as the outcome of the
                combined rebuild.
              </p>
            </div>
          </div>
        </section>
        <section className="sheet cream round method">
          <div className="wrap">
            <h2>How we measured this</h2>
            <dl className="notes">
              <div>
                <dt>Sources.</dt>
                <dd>
                  Leads, clicks, campaign costs and audience estimates come from
                  Meta Ads Manager. Location answers come from the lead sheets.
                  The trial ran from 23 to 28 April and the launch between 2 and
                  24 May 2026.
                </dd>
              </div>
              <div>
                <dt>Confirmed and estimated.</dt>
                <dd>
                  Of 1,283 May enquiries, 1,191 had a usable location answer and
                  1,142 said yes. The 57% figure uses confirmed answers only,
                  for both campaigns, and leaves out the 92 without a usable
                  answer.
                </dd>
              </div>
              <div>
                <dt>Admissions film.</dt>
                <dd>
                  Meta reports 207 leads and the lead sheet holds 206. We use
                  207 for enquiries and 206 for call outcomes.
                </dd>
              </div>
              <div>
                <dt>Limits.</dt>
                <dd>
                  These are enquiries and stated intentions. “Based in Gwalior”
                  is the parent’s own answer and does not confirm a visit or an
                  admission.
                </dd>
              </div>
            </dl>
          </div>
        </section>
        <CaseFaq heading="Questions we are often asked" faqs={study.faqs} />
        <ClosingCall study={study} mascot="search" linksLabel="Related" />
      </main>
    </div>
  );
}
