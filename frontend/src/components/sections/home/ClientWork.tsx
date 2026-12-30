import Link from "next/link";
import s from "./Home.module.css";

interface Project {
  slug: string;
  image: string;
  alt: string;
  result: string;
  client: string;
  text: string;
}

const leadProject: Project = {
  slug: "tnpa-social-media",
  image: "tnppl-season-2.webp",
  alt: "Players and a full crowd on the TNPPL Season 2 court at Express Avenue mall, Chennai",
  result: "3.7M views",
  client: "Tamil Nadu Pickleball Association",
  text: "We ran Instagram through Season 2 of its TNPPL league, live from Express Avenue, Chennai. The views are on TNPA\u2019s own reels.",
};

const projects: Project[] = [
  {
    slug: "dinamalar-ai-film",
    image: "dinamalar-at-75.webp",
    alt: "Framed portrait of Dinamalar founder T.V. Ramasubbaiyer on a desk of old newspapers, from the film",
    result: "23-minute film",
    client: "Dinamalar at 75",
    text: "We made a film on the paper\u2019s founder from one stamp painting. It premiered at the 75th anniversary in Chennai.",
  },
  {
    slug: "da-one-sports",
    image: "da-one-sports.webp",
    alt: "Young cricketer in whites sitting on the turf at a Da One Sports training session, seen from behind",
    result: "1,283 enquiries",
    client: "Da One Sports, Gwalior",
    text: "We ran Meta lead ads for Shikhar Dhawan\u2019s new cricket centre. They all came from parents, through one campaign.",
  },
  {
    slug: "vilaasa-estates",
    image: "vilaasa-estates.webp",
    alt: "Vilaasa Estates website showing three Dubai property listings",
    result: "3 currencies",
    client: "Vilaasa Estates",
    text: "We built a luxury property website for Dubai and India, with OTP-verified enquiries.",
  },
];

function ProjectLink({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <Link href={`/case-studies/${project.slug}`} className={`${s.job} ${className}`}>
      <span className={s.shot}>
        <img src={`/home/work/${project.image}`} alt={project.alt} loading="lazy" />
      </span>
      <span className={s.cap}>
        <span className={s.num}>{project.result}</span>
        <span>
          <span className={s.name}>{project.client}</span>
          <span className={s.desc}>{project.text}</span>
        </span>
      </span>
    </Link>
  );
}

const ClientWork = () => {
  return (
    <section id="work" className={`${s.sheet} ${s.deep}`}>
      <div className={s.wrap}>
        <div className={s.head}>
          <h2>What have we done for clients?</h2>
          <p>
            Here are some recent projects. Each one has the video and the full
            story behind it.
          </p>
        </div>

        <ProjectLink project={leadProject} className={s.lead} />
        <div className={s.jobs}>
          {projects.map((project) => (
            <ProjectLink key={project.slug} project={project} />
          ))}
        </div>
        <p className={s.all}>
          <Link href="/case-studies" className={s.btn}>
            See all our work
          </Link>
        </p>

        {/* Only client quotes we have confirmed go here. */}
        <div className={s.said}>
          <h2>What do clients say?</h2>
          <figure>
            <blockquote>
              &ldquo;Professional, proactive, and perfectly aligned with our
              brand. EyeLevel&rsquo;s celebrity connect delivered measurable buzz
              and real results.&rdquo;
            </blockquote>
            <figcaption className={s.by}>
              <img src="/home/logos/joyalukkas.webp" alt="Joyalukkas" loading="lazy" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default ClientWork;
