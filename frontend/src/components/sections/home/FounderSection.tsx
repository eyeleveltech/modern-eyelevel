import Link from "next/link";
import s from "./Home.module.css";

const FounderSection = () => {
  return (
    <section className={`${s.sheet} ${s.limebg} ${s.founder}`}>
      <div className={`${s.wrap} ${s.founderGrid}`}>
        <img
          src="/home/akmal-rahman.webp"
          width={900}
          height={1252}
          loading="lazy"
          alt="Akmal Rahman, Co-Founder of EyeLevel Growth Studio"
        />
        <div className={s.founderText}>
          <h2>Why do brands pick EyeLevel?</h2>
          <p className={s.say}>I sat where you&rsquo;re sitting.</p>
          <p>
            For 15 years, I was on the client side. I ran marketing for brands in
            India, the US, the UK and the UAE. I decided which agency got the
            budget and which one got fired.
          </p>
          <p>
            I kept seeing the same thing. Great pitches. Slow execution. Reports
            packed with reach and impressions. Nobody taking responsibility for
            sales.
          </p>
          <p>
            So we built EyeLevel the other way round. The team that plans your
            marketing also does the work. No account managers passing messages
            back and forth. We watch leads, sales and cost per lead, because
            those are the numbers your boss cares about.
          </p>
          <p className={s.sign}>Akmal Rahman, Co-Founder, EyeLevel Growth Studio</p>
          <Link href="/about" className={s.btn}>
            Read the founder&rsquo;s story
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;
