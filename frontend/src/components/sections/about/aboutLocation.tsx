import WavyUnderline from "@/components/shared/WavyUnderline";

const Location = () => {
  return (
    <section className="relative bg-background section-pad">
      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12 lg:gap-14">
        <h2 className="type-section text-primary lg:col-span-6">
          Where is EyeLevel <WavyUnderline>based?</WavyUnderline>
        </h2>
        <p className="type-lead max-w-[60ch] text-foreground/85 lg:col-span-6">
          Our office is in Ekkatuthangal, Chennai. We work with brands across
          India and abroad, including the UAE. Most of our work happens over
          calls, WhatsApp and shared dashboards. If you&rsquo;re in Chennai, book
          an appointment and meet us at the office.
        </p>
      </div>
    </section>
  );
};

export default Location;
