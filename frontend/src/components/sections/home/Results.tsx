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
    <section className="relative bg-background section-pad">
      <div className="mx-auto max-w-6xl">
        <h2 className="type-label text-primary">
          What do clients say?
        </h2>
        {testimonials.map((testimonial) => (
          <figure key={testimonial.company} className="mt-6">
            <blockquote className="max-w-[24em] type-section font-bricolage font-medium normal-case text-foreground">
              &ldquo;{testimonial.quote}&rdquo;
            </blockquote>
            <figcaption className="type-item normal-case mt-8 text-primary">
              {testimonial.company}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Results;
