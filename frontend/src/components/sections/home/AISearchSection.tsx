import Link from "next/link";
import { Mascot } from "@/components/shared/Mascot";
import s from "./Home.module.css";

const AISearchSection = () => {
  return (
    <section className={`${s.sheet} ${s.deep}`}>
      <div className={`${s.wrap} ${s.foundGrid}`}>
        <div>
          <h2>Can customers find you on Google and in AI answers?</h2>
          <p>
            A lot of buyers now ask ChatGPT, Gemini or Google&rsquo;s AI
            Overviews before they ever visit a website. If those tools don&rsquo;t
            know you, you&rsquo;re not on the shortlist. We work on your website,
            content and listings so Google, Bing and AI tools can find your
            business and describe it accurately.
          </p>
          <Link href="/services/seo-aeo-geo" className={s.btn}>
            How SEO, AEO and GEO work
          </Link>
        </div>
        <div>
          <Mascot
            name="home/search"
            poster="/home/mascots/search.webp"
            className={s.searcher}
          />
          <div
            role="img"
            aria-label="Illustration: a buyer asks an AI tool who to buy from. Two competitors are named and the third place is empty."
            className={s.answers}
          >
            <div className={s.question}>Who should I buy this from in Chennai?</div>
            <div className={s.answer}>
              Here are three worth a look:
              <div className={s.result}>
                <i>1</i>Your competitor
              </div>
              <div className={s.result}>
                <i>2</i>Your other competitor
              </div>
              <div className={`${s.result} ${s.you}`}>
                <i>3</i>You, if it knows you exist
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISearchSection;
