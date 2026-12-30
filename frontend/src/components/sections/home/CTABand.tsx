import Link from "next/link";
import { Mascot } from "@/components/shared/Mascot";
import s from "./Home.module.css";

const CTABand = () => {
  return (
    <section className={`${s.sheet} ${s.call}`}>
      <div className={`${s.wrap} ${s.callGrid}`}>
        <div className={s.callText}>
          <h2>What&rsquo;s stopping your marketing from working?</h2>
          <p>
            30 minutes. No pitch deck. We&rsquo;ll tell you what we see in your
            marketing. If we&rsquo;re not the right team for you, we&rsquo;ll say
            so upfront.
          </p>
          <div className={s.acts}>
            <Link href="/booking" className={s.btn}>
              Book a free 30-minute call
            </Link>
            <a
              href="https://wa.me/919789099499"
              target="_blank"
              rel="noopener noreferrer"
              className={s.txtlink}
            >
              WhatsApp us
            </a>
          </div>
          <p className={s.mail}>
            Or email <a href="mailto:hello@eyelevelstudio.in">hello@eyelevelstudio.in</a>
          </p>
        </div>
        <Mascot name="home/wave" poster="/home/mascots/wave.webp" className={s.waver} />
      </div>
    </section>
  );
};

export default CTABand;
