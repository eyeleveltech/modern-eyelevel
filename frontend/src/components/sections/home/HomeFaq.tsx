import Link from "next/link";
import { RichText } from "@/components/services/RichText";
import type { FaqEntry } from "@/hooks/schemas";
import s from "./Home.module.css";

const HomeFaq = ({ faqs }: { faqs: FaqEntry[] }) => {
  return (
    <section className={`${s.sheet} ${s.cream}`}>
      <div className={`${s.wrap} ${s.faqGrid}`}>
        <div className={s.faqSide}>
          <h2>Here&rsquo;s what people want to know</h2>
          <p>Still have questions?</p>
          <Link href="/contact" className={s.btn}>
            Let&rsquo;s talk
          </Link>
        </div>
        <div>
          {faqs.map((faq, idx) => (
            <details key={faq.question} open={idx === 0}>
              <summary>{faq.question}</summary>
              <p>
                <RichText text={faq.answer} />
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeFaq;
