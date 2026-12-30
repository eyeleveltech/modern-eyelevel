import Link from "next/link";
import { RichText } from "@/components/services/RichText";
import { Mascot } from "@/components/shared/Mascot";
import type { FaqEntry } from "@/hooks/schemas";

/** The end of the Services page: price, questions and the closing call. */
const ServicesClosing = ({ faqs }: { faqs: FaqEntry[] }) => (
  <>
    <section className="sheet deep round price" id="price">
      <div className="wrap g">
        <div className="txt">
          <h2>What shapes the price?</h2>
          <p>
            Every quote is built from what you need. The main things that change
            it are the number of services, how many channels or platforms, how
            much content each month, whether there’s a build (a site, an app, an
            agent), and how many markets you sell in.
          </p>
          <p>
            For a rough range on a website or app, try our{" "}
            <a href="/tools/website-app-cost-calculator/">
              free cost calculator
            </a>
            . For an exact quote, tell us what you need and we’ll share it with
            the schedule after a quick call.
          </p>
          <Link className="btn" href="/booking">
            Book a free 30-minute call
          </Link>
        </div>
        <Mascot
          name="home/execute"
          poster="/home/mascots/execute.webp"
          className="mon"
        />
      </div>
    </section>
    <section className="sheet cream round faq" id="questions">
      <div className="wrap g">
        <div className="side">
          <h2>Here’s what people want to know</h2>
          <p>Still have questions?</p>
          <Link className="btn" href="/contact">
            Let’s talk
          </Link>
        </div>
        <div>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0}>
              <summary>{faq.question}</summary>
              <p>
                <RichText text={faq.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
    <section className="sheet round call" id="call">
      <div className="wrap g">
        <div className="txt">
          <h2>Unsure where to start?</h2>
          <p>Book a call. We’ll tell you what we’d focus on first.</p>
          <div className="acts">
            <Link className="btn" href="/booking">
              Book a free 30-minute call
            </Link>
            <a
              className="txtlink"
              href="https://wa.me/919789099499"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp us
            </a>
          </div>
          <p className="mail">
            Or try our{" "}
            <a href="/tools/">
              free tools for your website, ads and social media
            </a>
          </p>
        </div>
        <Mascot
          name="home/wave"
          poster="/home/mascots/wave.webp"
          className="mon"
        />
      </div>
    </section>
  </>
);

export default ServicesClosing;
