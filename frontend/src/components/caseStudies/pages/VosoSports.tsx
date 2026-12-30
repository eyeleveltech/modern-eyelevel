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

const RAIL = [
  "White tee and blue track pant",
  "Black tee and grey track pant",
  "Black tee and two-tone shorts",
  "White tee and olive shorts",
  "Maroon two-tone tee",
  "Olive full-sleeve tee",
  "Navy polo",
  "Mint tee",
  "Grey full-sleeve tee",
  "Olive shorts",
  "Teal tee",
  "Teal full-sleeve polo",
  "Navy two-tone tee",
  "Navy and blue polo",
  "White tee and blue pant",
  "Black sleeveless tee and shorts",
];

export function VosoSports({ study }: { study: CaseStudy }) {
  return (
    <div className="el-cs" style={{ "--ac": "#dcf72f" } as CSSProperties}>
      <div className="chero vo">
        <div className="wrap hg">
          <div>
            <Crumb name={study.breadcrumb} />
            <CaseHeading text={study.heading} />
            <p className="intro">{study.summary}</p>
          </div>
          <ul className="tags">
            <li>
              <b>16</b>
              <span>products</span>
            </li>
            <li>
              <b>150</b>
              <span>colours</span>
            </li>
            <li>
              <b>375</b>
              <span>product images</span>
            </li>
          </ul>
        </div>
        <div className="rail">
          <ul>
            {[false, true].map((repeat) =>
              RAIL.map((alt, index) => (
                <li
                  key={`${repeat}-${index}`}
                  aria-hidden={repeat || undefined}
                >
                  <img
                    src={`/case-studies/img/voso-p${String(index + 1).padStart(2, "0")}.webp`}
                    width={138}
                    height={208}
                    alt={repeat ? "" : alt}
                  />
                </li>
              )),
            )}
          </ul>
        </div>
      </div>
      <main id="main">
        <section className="sheet blk round">
          <div className="wrap duo top">
            <div>
              <h2>What did VOSO Sports need?</h2>
              <p className="lg">
                VOSO makes quick-dry tees, polos, shorts and track pants in
                Tirupur. They wanted to sell direct to customers across India.
              </p>
              <p className="lg">
                They had the products, but no online store and no proper product
                photos.
              </p>
              <p className="lg">
                Shooting every product in every colour on a model would have
                been slow and costly.
              </p>
            </div>
            <Glance items={study.glance} />
          </div>
        </section>
        <section className="sheet cream round">
          <div className="wrap">
            <h2>What did EyeLevel do for VOSO Sports?</h2>
            <div className="shelf">
              <article className="w6 split k-lime">
                <div className="tx">
                  <h3>Designed and built the store on Shopify.</h3>
                  <p>
                    Shop by category, shop by activity, best sellers, reviews
                    and the brand story, all built mobile first.
                  </p>
                </div>
                <div className="brw">
                  <span className="bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    vososports.com
                  </span>
                  <div
                    className="view"
                    tabIndex={0}
                    role="region"
                    aria-label="The VOSO store, scroll to see the page"
                  >
                    <img
                      src="/case-studies/img/voso-home.webp"
                      width={1428}
                      height={760}
                      alt="The VOSO Sports homepage"
                      loading="lazy"
                    />
                    <img
                      src="/case-studies/img/voso-category.webp"
                      width={1428}
                      height={470}
                      alt="Shop by category on the VOSO store"
                      loading="lazy"
                    />
                    <img
                      src="/case-studies/img/voso-activity.webp"
                      width={1428}
                      height={630}
                      alt="Shop by activity on the VOSO store"
                      loading="lazy"
                    />
                    <img
                      src="/case-studies/img/voso-reviews.webp"
                      width={1428}
                      height={390}
                      alt="Customer reviews on the VOSO store"
                      loading="lazy"
                    />
                  </div>
                </div>
              </article>
              <article className="w6 made">
                <div className="tx">
                  <h3>
                    Shot the real products, then used AI for the catalogue.
                  </h3>
                  <p>
                    We photographed the physical pieces and used them as the
                    base for AI images: on model, front, back and close-up, in
                    every colour. Because each image starts from the real
                    garment, the fabric, fit and logo stay true across the whole
                    range.
                  </p>
                </div>
                <div className="ri">
                  <figure>
                    <img
                      src="/case-studies/img/voso-real.webp"
                      width={396}
                      height={540}
                      alt="The real VOSO shorts, photographed flat"
                      loading="lazy"
                    />
                    <figcaption>The product</figcaption>
                  </figure>
                  <svg viewBox="0 0 40 40" aria-hidden="true">
                    <path d="M8 4v32l28-16z" />
                  </svg>
                  <figure>
                    <img
                      src="/case-studies/img/voso-onmodel.webp"
                      width={396}
                      height={540}
                      alt="The shorts on a model"
                      loading="lazy"
                    />
                    <figcaption>On model</figcaption>
                  </figure>
                </div>
              </article>
              <article className="w3 k-mist pic">
                <div className="tx">
                  <h3>Set up every product properly.</h3>
                  <p>
                    Categories and activity collections, real colour options
                    with the right sizes and stock counts, SKUs, and size
                    charts. Each product was checked live, one by one.
                  </p>
                </div>
                <img
                  src="/case-studies/img/voso-polo.webp"
                  width={444}
                  height={652}
                  alt="Model wearing a navy and blue VOSO polo"
                  loading="lazy"
                />
              </article>
              <article className="w3 k-but">
                <div className="tx">
                  <h3>Set up payments, shipping and policies.</h3>
                  <p>
                    Cash on delivery and Razorpay (UPI, cards, net banking),
                    free shipping above ₹499, and Privacy, Refund, Shipping and
                    Terms pages.
                  </p>
                </div>
                <ul className="pay" aria-hidden="true">
                  <li>Cash on delivery</li>
                  <li>UPI</li>
                  <li>Cards</li>
                  <li>Net banking</li>
                  <li>Free shipping above ₹499</li>
                </ul>
              </article>
              <article className="w3 k-lime">
                <div className="tx">
                  <h3>Made the store ready for search and ads.</h3>
                  <p>
                    SEO titles, descriptions and alt text for every product,
                    breadcrumb structured data, Google Tag Manager, Google
                    Analytics 4 and a Google Merchant Centre product feed.
                  </p>
                </div>
                <ul className="pay" aria-hidden="true">
                  <li>Google Tag Manager</li>
                  <li>Google Analytics 4</li>
                  <li>Google Merchant Centre</li>
                </ul>
              </article>
              <article className="w3 k-cream2 pic">
                <div className="tx">
                  <h3>Added new products as the range grew.</h3>
                  <p>
                    Four new products (Elite Shorts, Pro Fit Full Pant, Sharks
                    Shorts, Step Up Full Pant) went live in 28 more colours,
                    made the same way from real samples.
                  </p>
                </div>
                <img
                  src="/case-studies/img/voso-tee.webp"
                  width={338}
                  height={512}
                  alt="Model wearing a mint VOSO tee"
                  loading="lazy"
                />
              </article>
            </div>
          </div>
        </section>
        <section className="sheet limebg round">
          <div className="wrap">
            <h2>Key takeaways</h2>
            <Takeaways items={study.takeaways} />
          </div>
        </section>
        <WatchSection study={study} tone="blk" />
        <CaseFaq faqs={study.faqs} />
        <ClosingCall study={study} mascot="box" />
      </main>
    </div>
  );
}
