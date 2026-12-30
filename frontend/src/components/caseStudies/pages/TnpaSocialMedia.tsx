import type { CSSProperties } from "react";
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

export function TnpaSocialMedia({ study }: { study: CaseStudy }) {
  return (
    <div className="el-cs" style={{ "--ac": "#ffd21f" } as CSSProperties}>
      <div className="chero tn">
        <div className="wrap">
          <Crumb name={study.breadcrumb} />
          <div className="hg">
            <CaseHeading text={study.heading} />
            <div>
              <p className="intro">{study.summary}</p>
            </div>
          </div>
          <figure className="court">
            <ol
              className="mon9"
              aria-label="Posts a month on TNPA’s own account"
            >
              <li style={{ "--h": "1.4%" } as CSSProperties}>
                <span>
                  <b>3</b>
                  <i />
                </span>
                <em>Apr</em>
              </li>
              <li style={{ "--h": "1.4%" } as CSSProperties}>
                <span>
                  <b>3</b>
                  <i />
                </span>
                <em>May</em>
              </li>
              <li style={{ "--h": "5.2%" } as CSSProperties}>
                <span>
                  <b>11</b>
                  <i />
                </span>
                <em>Jun</em>
              </li>
              <li style={{ "--h": "16.2%" } as CSSProperties}>
                <span>
                  <b>34</b>
                  <i />
                </span>
                <em>Jul</em>
              </li>
              <li style={{ "--h": "40.0%" } as CSSProperties}>
                <span>
                  <b>84</b>
                  <i />
                </span>
                <em>Aug</em>
              </li>
              <li style={{ "--h": "100.0%" } as CSSProperties} className="pk">
                <span>
                  <b>210</b>
                  <i />
                </span>
                <em>Sep</em>
              </li>
              <li style={{ "--h": "10.0%" } as CSSProperties}>
                <span>
                  <b>21</b>
                  <i />
                </span>
                <em>Oct</em>
              </li>
              <li style={{ "--h": "10.5%" } as CSSProperties}>
                <span>
                  <b>22</b>
                  <i />
                </span>
                <em>Nov</em>
              </li>
              <li style={{ "--h": "12.4%" } as CSSProperties}>
                <span>
                  <b>26</b>
                  <i />
                </span>
                <em>Dec</em>
              </li>
            </ol>
            <figcaption>
              Monthly posts on TNPA’s own account, December to the 18th
            </figcaption>
          </figure>
        </div>
      </div>
      <main id="main">
        <section className="sheet cream round">
          <div className="wrap duo top">
            <div>
              <h2>What did TNPA need?</h2>
              <p className="lg">
                TNPA runs pickleball in Tamil Nadu: state tournaments, junior
                squads and, this year, Season 2 of its franchise league, TNPPL.
                In April and May 2026 the account posted 3 times a month. That
                was fine for a quiet season. It was not enough for a league.
                Teams, owners, sponsors and players all had to be on Instagram
                well before the first serve, and the feed had to keep going
                after the final.
              </p>
            </div>
            <Glance items={study.glance} />
          </div>
        </section>
        <section className="sheet nvy round">
          <div className="wrap">
            <h2>What did EyeLevel do for TNPA?</h2>
            <div className="set">
              <div className="fan">
                <figure>
                  <img
                    src="/case-studies/img/tnpa-reel-launch.webp"
                    width={354}
                    height={634}
                    alt="TNPPL Season 2 grand launch and player auction reel"
                    loading="lazy"
                  />
                </figure>
                <figure>
                  <img
                    src="/case-studies/img/tnpa-reel-owner.webp"
                    width={354}
                    height={634}
                    alt="Welcome reel for a team owner"
                    loading="lazy"
                  />
                </figure>
                <figure>
                  <img
                    src="/case-studies/img/tnpa-reel-venue.webp"
                    width={434}
                    height={774}
                    alt="Official venue reveal reel for Express Avenue"
                    loading="lazy"
                  />
                </figure>
              </div>
              <div className="tx">
                <h3>Built the league’s story before it started.</h3>
                <p>
                  From June we posted every franchise launch, the league anthem,
                  the player registration call, the venue reveal and the
                  auction. People were watching before a single match was
                  played: the welcome reels for two team owners crossed 705,000
                  and 397,000 views.
                </p>
              </div>
            </div>
            <div className="set flip">
              <div className="fan duoi">
                <figure>
                  <img
                    src="/case-studies/img/tnpa-reel-indianbank.webp"
                    width={326}
                    height={580}
                    alt="Indian Bank sponsor announcement"
                    loading="lazy"
                  />
                </figure>
                <figure className="wd">
                  <img
                    src="/case-studies/img/tnpa-auction.webp"
                    width={1400}
                    height={933}
                    alt="A team raising its paddle at the TNPPL player auction"
                    loading="lazy"
                  />
                </figure>
              </div>
              <div className="tx">
                <h3>Brought sponsors onto the feed.</h3>
                <p>
                  Each partner got its own announcement: Cavin’s as title
                  sponsor, Indian Bank, Boom Cars, Geetham Veg and DYSSC.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sheet limebg round live">
          <div className="wrap">
            <div className="tx">
              <h3>Posted from the court, live.</h3>
              <p>
                We posted from Express Avenue across all four match days. The
                EyeLevel crew worked from the venue: filming matches,
                interviewing players and editing at a desk beside the court.
                Fixtures went up before each tie. Scores, match breakdowns and
                Player of the Tie reels went up after it. TNPA’s grid carried
                251 posts in those four days, 68 to 72 a day for the first
                three.
              </p>
            </div>
            <div className="wall">
              <figure className="a1">
                <img
                  src="/case-studies/img/tnpa-court.webp"
                  width={1700}
                  height={697}
                  alt="The court at Express Avenue with players lined up and a full crowd"
                  loading="lazy"
                />
              </figure>
              <figure className="a2">
                <img
                  src="/case-studies/img/tnpa-crew-desk.webp"
                  width={900}
                  height={1200}
                  alt="The EyeLevel crew editing at a desk beside the court"
                  loading="lazy"
                />
              </figure>
              <figure className="a3">
                <img
                  src="/case-studies/img/tnpa-crew-interview.webp"
                  width={620}
                  height={660}
                  alt="A player interview in front of the TNPPL backdrop"
                  loading="lazy"
                />
              </figure>
              <figure className="a4">
                <img
                  src="/case-studies/img/tnpa-crew-filming.webp"
                  width={622}
                  height={740}
                  alt="An EyeLevel crew member filming a match"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>
        <section className="sheet nvy round">
          <div className="wrap">
            <div className="twoup">
              <article>
                <figure className="wd">
                  <img
                    src="/case-studies/img/tnpa-winners.webp"
                    width={1500}
                    height={800}
                    alt="The winning team celebrating with the trophy"
                    loading="lazy"
                  />
                </figure>
                <div className="tx">
                  <h3>Co-posted with the teams.</h3>
                  <p>
                    We set up collab posts with team accounts, sponsors and
                    media pages. One post, two audiences. 34 accounts co-posted
                    with TNPA in the period.
                  </p>
                </div>
              </article>
              <article>
                <figure className="sq">
                  <img
                    src="/case-studies/img/tnpa-after.webp"
                    width={640}
                    height={430}
                    alt="Posts from the junior nationals and the state tournament"
                    loading="lazy"
                  />
                </figure>
                <div className="tx">
                  <h3>Kept the feed alive after the final.</h3>
                  <p>
                    From October to December we posted 69 times: the 8th Tamil
                    Nadu State Tournament, results by category, player tips and
                    Team Tamil Nadu at the IPA Juniors National Pickleball
                    Tournament.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sheet cream round">
          <div className="wrap">
            <div className="head">
              <h2>Results</h2>
              <p>
                All numbers below come from TNPA’s public Instagram data,
                scraped with Apify on 18 December 2026, covering 19 April to 18
                December 2026. Views are reel plays. “TNPA’s grid” includes
                collab posts that show on TNPA’s profile.
              </p>
            </div>
            <div className="best">
              <figure>
                <img
                  src="/case-studies/img/tnpa-reel-stars.webp"
                  width={464}
                  height={826}
                  alt="Stars. Paddles. Action. The most watched reel on TNPA’s account"
                  loading="lazy"
                />
              </figure>
              <div>
                <div className="tw">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Metric</th>
                        <th scope="col">Value</th>
                        <th scope="col">Period</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Posts on TNPA’s own account</th>
                        <td data-l="Value">414</td>
                        <td data-l="Period">Apr to Dec 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">Posts a month, before and at peak</th>
                        <td data-l="Value">
                          3 (April, May) to 210 (September)
                        </td>
                        <td data-l="Period">Apr to Sep 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">Views on TNPA’s own reels</th>
                        <td data-l="Value">3.7 million</td>
                        <td data-l="Period">Apr to Dec 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">Likes on TNPA’s own posts</th>
                        <td data-l="Value">92,219</td>
                        <td data-l="Period">Apr to Dec 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">Most watched reel on TNPA’s account</th>
                        <td data-l="Value">
                          1.41 million views, 39,030 likes (“Stars. Paddles.
                          Action.”, 26 Sept)
                        </td>
                        <td data-l="Period">Sept 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Posts on TNPA’s grid during the league
                        </th>
                        <td data-l="Value">251 posts, 99 reels</td>
                        <td data-l="Period">17 to 20 Sept 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Views on TNPA’s grid during the league, collabs
                          included
                        </th>
                        <td data-l="Value">6.9 million</td>
                        <td data-l="Period">17 to 20 Sept 2026</td>
                      </tr>
                      <tr>
                        <th scope="row">Followers</th>
                        <td data-l="Value">7,818</td>
                        <td data-l="Period">
                          As of 18 Dec 2026 (Social Blade)
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className="topics">
              <h3>What we posted, by caption topic (all 715 grid posts)</h3>
              <ul>
                <li style={{ "--w": "100.0%" } as CSSProperties}>
                  <span>Live match coverage</span>
                  <i />
                  <b>310</b>
                </li>
                <li style={{ "--w": "21.3%" } as CSSProperties}>
                  <span>State and national events</span>
                  <i />
                  <b>66</b>
                </li>
                <li style={{ "--w": "14.8%" } as CSSProperties}>
                  <span>Auctions and squads</span>
                  <i />
                  <b>46</b>
                </li>
                <li style={{ "--w": "13.9%" } as CSSProperties}>
                  <span>Franchise launches</span>
                  <i />
                  <b>43</b>
                </li>
                <li style={{ "--w": "13.9%" } as CSSProperties}>
                  <span>Celebrity moments</span>
                  <i />
                  <b>43</b>
                </li>
                <li style={{ "--w": "12.3%" } as CSSProperties}>
                  <span>Sponsors and partners</span>
                  <i />
                  <b>38</b>
                </li>
                <li style={{ "--w": "10.3%" } as CSSProperties}>
                  <span>Countdowns and hype</span>
                  <i />
                  <b>32</b>
                </li>
                <li style={{ "--w": "2.9%" } as CSSProperties}>
                  <span>Player tips</span>
                  <i />
                  <b>9</b>
                </li>
                <li style={{ "--w": "41.3%" } as CSSProperties}>
                  <span>Other</span>
                  <i />
                  <b>128</b>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sheet yel round">
          <div className="wrap">
            <h2>Key takeaways</h2>
            <Takeaways items={study.takeaways} />
          </div>
        </section>
        <WatchSection study={study} tone="nvy" />
        <CaseFaq faqs={study.faqs} />
        <ClosingCall study={study} mascot="megaphone" />
      </main>
    </div>
  );
}
