import type { CSSProperties } from "react";
import Link from "next/link";
import { CaseFaq, ClosingCall, Crumb } from "../parts";
import type { CaseStudy } from "@/types/caseStudy";

const IMG = "/case-studies/img";

export function TnpaSocialMedia({ study }: { study: CaseStudy }) {
  return (
    <div className="el-cs" style={{ "--ac": "#ffd21f" } as CSSProperties}>
      <div className="chero tn">
        <div className="wrap hg">
          <div>
            <Crumb name={study.breadcrumb} />
            <p className="tag">Social media management · Sports league</p>
            <h1>{study.heading}</h1>
            <p className="intro">{study.summary}</p>
            <div className="acts">
              <Link className="btn" href="/contact">
                {study.cta.button}
              </Link>
            </div>
          </div>
          <figure className="court poster">
            <img
              src={`${IMG}/tnpa-reel-venue.webp`}
              width={434}
              height={774}
              alt="TNPPL Season 2 poster at Express Avenue, Chennai"
              loading="eager"
            />
          </figure>
        </div>
        <div className="wrap">
          <ul className="nums strip">
            <li>
              <b>14.5 million</b>
              <span>
                Views on reels shown on TNPA’s Instagram profile, April to
                December 2026
              </span>
            </li>
            <li>
              <b>75%</b>
              <span>Share of those views from reels published by partners</span>
            </li>
            <li>
              <b>4x</b>
              <span>
                Followers, from 1,968 in March to 7,818 in December 2026
              </span>
            </li>
          </ul>
        </div>
      </div>
      <main id="main">
        <section className="sheet cream round">
          <div className="wrap duo">
            <div>
              <h2>A state association with a franchise league to launch</h2>
              <p>
                The Tamil Nadu Pickleball Association (TNPA) governs the sport
                in the state. It runs state championships, supports junior
                players and conducts the Tamil Nadu Pickleball Premier League
                (TNPPL). Season 2, sponsored by Cavin’s, brought 12 city and
                district franchises to Express Avenue mall in Chennai from 17 to
                20 September 2026.
              </p>
              <p>
                EyeLevel began managing TNPA’s social media in February 2026.
                Our work covered planning, design, video, daily publishing and
                live coverage from the venue.
              </p>
            </div>
            <figure className="ph">
              <img
                src={`${IMG}/tnpa-winners.webp`}
                width={1500}
                height={800}
                alt="The winning team celebrating with the trophy"
                loading="lazy"
              />
            </figure>
          </div>
          <div className="wrap duo flip sp">
            <div className="tally even" aria-hidden="true">
              <p>
                <b>12</b>
                <span>franchises</span>
              </p>
              <p>
                <b>1,968</b>
                <span>followers</span>
              </p>
            </div>
            <div>
              <h2>The league was bigger than the account promoting it</h2>
              <p>
                A franchise league has to satisfy several groups at once. Owners
                want their team to look like a serious sports property. Sponsors
                want to be seen. Players want recognition, and the public needs
                a reason to walk in and watch a sport many of them have never
                played.
              </p>
              <p>
                TNPA’s own Instagram account had to serve all of them with 1,968
                followers. The season’s dates also moved from June to September
                while the venue was being settled, so the account had to hold
                interest for months without a fixed first match to count down
                to.
              </p>
              <p>
                Posting more often would have helped the feed look active. It
                would still have been speaking to the same small audience.
              </p>
            </div>
          </div>
        </section>
        <section className="sheet limebg round">
          <div className="wrap">
            <h2>What the account and the season were telling us</h2>
            <ol className="finds thirds">
              <li>
                <b className="n" aria-hidden="true">
                  1
                </b>
                <div>
                  <h3>
                    The audience already existed, on other people’s profiles.
                  </h3>
                  <p>
                    Every franchise had an owner, a squad and a home city.
                    Several owners were well known in Tamil cinema and business.
                    Together, the teams, players, sponsors and media pages could
                    reach far more people than the association could alone.
                  </p>
                </div>
              </li>
              <li>
                <b className="n" aria-hidden="true">
                  2
                </b>
                <div>
                  <h3>A tag would not carry the league very far.</h3>
                  <p>
                    A tag only points to another account. An Instagram Collab
                    post appears on both profiles and can reach both sets of
                    followers, with the views and likes counted together. It
                    costs nothing extra to publish.
                  </p>
                </div>
              </li>
              <li>
                <b className="n" aria-hidden="true">
                  3
                </b>
                <div>
                  <h3>
                    Match coverage and public attention are two different jobs.
                  </h3>
                  <p>
                    Results and Player of the Tie posts matter to players,
                    families and franchises. A person who has never watched
                    pickleball needs another way in, usually a face they
                    recognise.
                  </p>
                </div>
              </li>
            </ol>
          </div>
        </section>
        <section className="sheet nvy round">
          <div className="wrap">
            <div className="duo">
              <div>
                <h2>The strategy: make every franchise a publisher</h2>
                <p>
                  We gave TNPA’s account two roles. It would be the official
                  record of the league, and it would be the place where every
                  partner’s content came together.
                </p>
              </div>
              <figure className="ph">
                <img
                  src={`${IMG}/tnpa-auction.webp`}
                  width={1400}
                  height={933}
                  alt="TNPPL Season 2 franchise owners and teams at the player auction"
                  loading="lazy"
                />
              </figure>
            </div>
            <ul className="four plan">
              <li>
                <h3>Launch the people before the matches.</h3>
                <p>
                  Franchise and owner launches came first, because they could be
                  promoted while the dates were still open.
                </p>
              </li>
              <li>
                <h3>Build Collab posts into the plan.</h3>
                <p>
                  Team launches, jerseys, player stories and match moments were
                  opportunities for a joint post.
                </p>
              </li>
              <li>
                <h3>Separate reach from record.</h3>
                <p>
                  Star-led reels were made to travel. Results, fixtures and
                  player recognition were made to be complete and quick.
                </p>
              </li>
              <li>
                <h3>Put the crew at the venue.</h3>
                <p>
                  Four days of matches on two courts could not be covered from
                  an office.
                </p>
              </li>
            </ul>
          </div>
        </section>
        <section className="sheet cream round">
          <div className="wrap">
            <h2>How the season was built</h2>
            <div className="court" aria-hidden="true">
              <ol className="mon9 phases">
                <li style={{ "--h": "14.5%" } as CSSProperties}>
                  <span>
                    <b>1.0 million</b>
                    <i />
                  </span>
                  <em>June and July</em>
                </li>
                <li style={{ "--h": "62.3%" } as CSSProperties}>
                  <span>
                    <b>4.3 million</b>
                    <i />
                  </span>
                  <em>1 August to 16 September</em>
                </li>
                <li style={{ "--h": "100%" } as CSSProperties} className="pk">
                  <span>
                    <b>6.9 million</b>
                    <i />
                  </span>
                  <em>17 to 20 September</em>
                </li>
              </ol>
            </div>
            <div className="tw built">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Phase</th>
                    <th scope="col">What we focused on</th>
                    <th scope="col">Posts on TNPA’s profile</th>
                    <th scope="col">From partners</th>
                    <th scope="col">Views</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">June and July</th>
                    <td data-l="What we focused on">
                      Franchise and owner launches, the league anthem, player
                      registration, venue reveal
                    </td>
                    <td data-l="Posts on TNPA’s profile">57</td>
                    <td data-l="From partners">12</td>
                    <td data-l="Views">1.0 million</td>
                  </tr>
                  <tr>
                    <th scope="row">1 August to 16 September</th>
                    <td data-l="What we focused on">
                      Auction, squads, jerseys, sponsors, mascot contest,
                      countdown
                    </td>
                    <td data-l="Posts on TNPA’s profile">221</td>
                    <td data-l="From partners">106</td>
                    <td data-l="Views">4.3 million</td>
                  </tr>
                  <tr>
                    <th scope="row">17 to 20 September</th>
                    <td data-l="What we focused on">
                      Live league coverage from Express Avenue
                    </td>
                    <td data-l="Posts on TNPA’s profile">251</td>
                    <td data-l="From partners">87</td>
                    <td data-l="Views">6.9 million</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="cap">
              The remaining posts and views fall in April, May and the weeks
              after the final.
            </p>
            <div className="three">
              <div>
                <h3>Before the league.</h3>
                <p>
                  The first team Collab posts appeared in July. By 11 September,
                  all 12 franchises had published with TNPA. The account also
                  gave owners and players their own space through interviews,
                  auction stories and squad features.
                </p>
              </div>
              <div>
                <h3>During the league.</h3>
                <p>
                  Our crew filmed, interviewed and edited beside the court.
                  TNPA’s profile carried between 68 and 72 posts a day for the
                  first three days and 43 on the final day. Fixtures went out
                  before play, followed by results, match moments and Player of
                  the Tie features.
                </p>
              </div>
              <div>
                <h3>Around the league.</h3>
                <p>
                  Sponsors received their own announcements, and the public was
                  invited to design the league mascot. That contest reel alone
                  drew more than 84,000 views.
                </p>
              </div>
            </div>
            <div className="wall">
              <figure className="a1">
                <img
                  src={`${IMG}/tnpa-court.webp`}
                  width={1700}
                  height={697}
                  alt="The court at Express Avenue with players lined up and a full crowd"
                  loading="lazy"
                />
              </figure>
              <figure className="a2">
                <img
                  src={`${IMG}/tnpa-crew-filming.webp`}
                  width={622}
                  height={740}
                  alt="EyeLevel crew filming a TNPPL match beside the court"
                  loading="lazy"
                />
              </figure>
              <figure>
                <img
                  src={`${IMG}/tnpa-crew-interview.webp`}
                  width={620}
                  height={660}
                  alt="A player interview in front of the TNPPL backdrop"
                  loading="lazy"
                />
              </figure>
              <figure>
                <img
                  src={`${IMG}/tnpa-crew-desk.webp`}
                  width={900}
                  height={1200}
                  alt="The EyeLevel crew editing at a desk beside the court"
                  loading="lazy"
                />
              </figure>
            </div>
          </div>
        </section>
        <section className="sheet nvy round">
          <div className="wrap">
            <div className="head">
              <h2>What people watched</h2>
              <p>
                Partners published 188 of the 301 reels on TNPA’s profile. Media
                pages posted the fewest and travelled the furthest.
              </p>
            </div>
            <div className="best">
              <figure>
                <img
                  src={`${IMG}/tnpa-reel-stars.webp`}
                  width={464}
                  height={826}
                  alt="Star-led TNPPL reel on TNPA’s Instagram profile"
                  loading="lazy"
                />
              </figure>
              <div className="tw bars share">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Published by</th>
                      <th scope="col">Accounts</th>
                      <th scope="col">Reels</th>
                      <th scope="col">Views</th>
                      <th scope="col">Share of views</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">TNPA</th>
                      <td data-l="Accounts">1</td>
                      <td data-l="Reels">113</td>
                      <td data-l="Views">3.70 million</td>
                      <td data-l="Share of views" className="barc">
                        <span style={{ "--w": "64.1%" } as CSSProperties}>
                          <i />
                        </span>
                        <b>25%</b>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">The 12 franchises</th>
                      <td data-l="Accounts">12</td>
                      <td data-l="Reels">128</td>
                      <td data-l="Views">4.11 million</td>
                      <td data-l="Share of views" className="barc">
                        <span style={{ "--w": "71.8%" } as CSSProperties}>
                          <i />
                        </span>
                        <b>28%</b>
                      </td>
                    </tr>
                    <tr className="pk">
                      <th scope="row">Media pages</th>
                      <td data-l="Accounts">4</td>
                      <td data-l="Reels">43</td>
                      <td data-l="Views">5.74 million</td>
                      <td data-l="Share of views" className="barc">
                        <span style={{ "--w": "100%" } as CSSProperties}>
                          <i />
                        </span>
                        <b>39%</b>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Players, creators, sponsors and others
                      </th>
                      <td data-l="Accounts">18</td>
                      <td data-l="Reels">17</td>
                      <td data-l="Views">1.00 million</td>
                      <td data-l="Share of views" className="barc">
                        <span style={{ "--w": "17.9%" } as CSSProperties}>
                          <i />
                        </span>
                        <b>7%</b>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="cols">
              <p>
                The largest single reel, a celebrity match published by the
                media page Blacksheep, reached 4.5 million views. Leave it out
                and partners still account for 63% of the remaining views.
              </p>
              <p>
                Star power showed up on TNPA’s own account too. Seven of its 113
                reels were built around well-known names, including team owners
                Varalaxmi Sarathkumar and Keerthy Pandian. Those seven brought
                73% of the account’s own views. The middle-ranked star reel drew
                about 58,000 views, against about 4,600 for the rest.
              </p>
              <p>
                Match content did a quieter job. The 21 Player of the Tie reels
                typically drew around 4,700 views each. We would not judge them
                on reach. They gave players and franchises something official to
                share, and gave the league a record of every day.
              </p>
              <p>
                Our reading is that familiar faces opened the door for people
                new to the sport, while match coverage served those already
                inside it. A league needs both, planned and measured separately.
              </p>
            </div>
          </div>
        </section>
        <section className="sheet yel round">
          <div className="wrap">
            <h2>What changed for TNPA</h2>
            <div className="tw">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Result</th>
                    <th scope="col">Period</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Instagram followers</th>
                    <td data-l="Result">1,968 to 7,818</td>
                    <td data-l="Period">24 March to 18 December 2026</td>
                  </tr>
                  <tr>
                    <th scope="row">Views on TNPA’s profile</th>
                    <td data-l="Result">14.5 million</td>
                    <td data-l="Period">19 April to 18 December 2026</td>
                  </tr>
                  <tr>
                    <th scope="row">Views during the league</th>
                    <td data-l="Result">6.9 million</td>
                    <td data-l="Period">17 to 20 September 2026</td>
                  </tr>
                  <tr>
                    <th scope="row">Likes on TNPA’s profile</th>
                    <td data-l="Result">348,000</td>
                    <td data-l="Period">19 April to 18 December 2026</td>
                  </tr>
                  <tr>
                    <th scope="row">Franchises publishing with TNPA</th>
                    <td data-l="Result">12 of 12</td>
                    <td data-l="Period">By 11 September 2026</td>
                  </tr>
                  <tr>
                    <th scope="row">Partner accounts publishing with TNPA</th>
                    <td data-l="Result">34</td>
                    <td data-l="Period">19 April to 18 December 2026</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="after">
              For the association, the larger gain is a working model. TNPA now
              has a following about four times its March size, a set of
              franchises used to publishing with it, and clear evidence of which
              content brings new people in and which content serves the
              community.
            </p>
          </div>
        </section>
        <section className="sheet cream round method">
          <div className="wrap">
            <h2>How we measured this</h2>
            <ul className="notes">
              <li>
                Post, view and like counts come from TNPA’s public Instagram
                profile, collected on 18 December 2026. Views are total plays,
                so one person can be counted more than once.
              </li>
              <li>
                The profile total includes Collab posts published by partners.
                TNPA’s own reels account for 3.7 million of the 14.5 million.
              </li>
              <li>
                September brought 78% of all views, so this is the pattern of a
                league season and not a monthly average.
              </li>
              <li>
                Star-led reels were identified from the names in their captions.
              </li>
              <li>
                We did not measure how many viewers came to the venue,
                registered as players or bought from a sponsor.
              </li>
            </ul>
          </div>
        </section>
        <CaseFaq
          heading="Questions event and league organisers ask"
          faqs={study.faqs}
        />
        <ClosingCall study={study} mascot="megaphone" linksLabel="Related" />
      </main>
    </div>
  );
}
