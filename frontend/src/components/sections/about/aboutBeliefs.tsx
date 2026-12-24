import { Mascot } from "@/components/shared/Mascot";
import WavyUnderline from "@/components/shared/WavyUnderline";

const beliefs = [
  {
    title: "The person who plans it has sat in your chair",
    body: "We\u2019ve been on the client side. We know what your boss will ask when you present the marketing plan.",
    // Spins round in an office chair.
    mascot: "read",
    mascotClassName: "aspect-square w-[17rem] md:w-[25rem] lg:w-[31rem] -mr-9 md:-mr-4 lg:-mr-2",
    // Each panel pins a little lower, so the ones before it stay in view.
    panelClassName: "top-20 bg-background md:top-24",
  },
  {
    title: "The same people plan it and do it",
    body: "The team that puts your strategy together also handles the shoots, ads and development work.",
    // Builds the wall himself, brick by brick.
    mascot: "home/execute",
    mascotClassName: "aspect-square w-[15rem] md:w-[22rem] lg:w-[26rem] -mb-5 mr-3 md:-mb-8 md:mr-6 lg:-mb-9 lg:mr-8",
    panelClassName: "top-[5.75rem] bg-secondary md:top-28",
  },
  {
    title: "We count what you count",
    body: "Leads, sales and cost per lead. Reach and impressions are on the report too, but they\u2019re not the score.",
    // Suited up, keeping every number in the air.
    mascot: "expert",
    mascotClassName: "aspect-[3/2] w-[19rem] md:w-[28rem] lg:w-[34rem] -mr-10 md:-mr-14",
    panelClassName: "top-[6.5rem] bg-[#34594b] md:top-32",
  },
];

/** Three statements that stack on top of each other as you scroll. */
const Beliefs = () => {
  return (
    <section className="section-pad relative bg-forest-deep">
      <div className="mx-auto max-w-6xl">
        <h2 className="type-section text-primary">
          What do we <WavyUnderline>believe?</WavyUnderline>
        </h2>

        <div className="mt-12 space-y-6 md:mt-16 md:space-y-10">
          {beliefs.map((belief) => (
            <div
              key={belief.title}
              className={`sticky grid min-h-[33rem] overflow-hidden rounded-3xl border border-white/10 shadow-[0_-18px_40px_-18px_rgba(0,0,0,0.45)] md:min-h-[27rem] lg:min-h-[31rem] md:grid-cols-12 ${belief.panelClassName}`}
            >
              <div className="relative z-10 flex flex-col gap-4 p-7 pb-0 md:col-span-7 md:justify-between md:gap-10 md:p-10 lg:p-12">
                <h3 className="type-feature text-primary">{belief.title}</h3>
                <p className="type-lead max-w-[38ch] font-medium text-foreground">
                  {belief.body}
                </p>
              </div>
              <div className="relative flex items-end justify-end self-end md:col-span-5">
                <Mascot
                  name={belief.mascot}
                  className={`shrink-0 ${belief.mascotClassName}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Beliefs;
