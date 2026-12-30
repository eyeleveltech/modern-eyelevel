import { Mascot } from "@/components/shared/Mascot";
import s from "./Home.module.css";

const steps = [
  {
    animation: "stare",
    title: "We stare",
    text: "We study your ads, website, social pages and sales data to find where you\u2019re losing leads.",
  },
  {
    animation: "plan",
    title: "We plan",
    text: "One plan with the channels, the budget split and the numbers we\u2019ll be judged on. You approve it before we spend anything.",
  },
  {
    animation: "execute",
    title: "We execute",
    text: "We shoot, design, build and launch. The people who made the plan are the people doing the work.",
  },
  {
    animation: "enforce",
    title: "We enforce",
    text: "We stop what isn\u2019t working and spend more on what is. Every month, we show you the numbers.",
  },
];

const ProcessSection = () => {
  return (
    <section className={`${s.sheet} ${s.mid}`}>
      <div className={s.wrap}>
        <h2>How do we work with you?</h2>
        <ol className={s.steps}>
          {steps.map(({ animation, title, text }, idx) => (
            <li key={animation}>
              <Mascot
                name={`home/${animation}`}
                poster={`/home/mascots/${animation}.webp`}
                className={s.stepMascot}
              />
              <div className={s.step}>
                <h3>
                  {idx + 1}. {title}
                </h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessSection;
