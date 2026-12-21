// Only client quotes we have confirmed go here.
const testimonials = [
  {
    quote:
      "Professional, proactive, and perfectly aligned with our brand. EyeLevel\u2019s celebrity connect delivered measurable buzz and real results.",
    company: "Joyalukkas",
  },
];

const Results = () => {
  return (
    <section className="relative bg-background px-4 py-16 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-dela text-lg uppercase text-primary md:text-xl">
          What do clients say?
        </h2>
        {testimonials.map((testimonial) => (
          <figure key={testimonial.company} className="mt-6">
            <blockquote className="max-w-[24em] text-pretty font-bricolage text-2xl font-medium leading-[1.35] text-foreground md:text-4xl md:leading-[1.3] lg:text-5xl lg:leading-[1.25]">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 font-dela text-xl text-primary md:text-2xl">
              {testimonial.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Results;
