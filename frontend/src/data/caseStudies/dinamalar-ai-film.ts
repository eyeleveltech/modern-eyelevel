import type { CaseStudy } from "@/types/caseStudy";

export const dinamalarAiFilm: CaseStudy = {
  slug: "dinamalar-ai-film",
  name: "Dinamalar at 75",
  cardText: "A 23-minute AI biopic of the paper’s founder, T.V. Ramasubbaiyer, made from a single stamp painting.",
  tags: ["AI video production"],
  filters: ["AI video production"],
  seo: {
    title: "Dinamalar 75 years: AI documentary on its founder, by EyeLevel",
    description: "How EyeLevel made a 23-minute AI film on Dinamalar founder T.V. Ramasubbaiyer from one stamp painting, shown at Dinamalar's 75th anniversary in Chennai.",
  },
  breadcrumb: "Dinamalar AI film",
  eyebrow: "AI video production",
  heading: "Dinamalar at 75: an AI documentary on its founder, built from one stamp",
  headingUnderline: "AI documentary",
  summary: "For Dinamalar's 75th anniversary, EyeLevel Growth Studio made a 23-minute AI documentary on the newspaper's founder, T.V. Ramasubbaiyer. We had no usable photographs of him, only the painting on his India Post stamp. From that one face we built a character, aged him across 35 years and recreated every decade. The film was screened at the anniversary celebration in Chennai.",
  fullVideo: {
    src: "/case-studies/dinamalar-ai-film-16x9.mp4",
    poster: "/case-studies/dinamalar-ai-film-thumb.jpg",
    title: "Dinamalar 75 years: how we made the AI film on its founder",
    caption: "A 56-second look at the film, with clips from the final cut and the story behind it.",
    duration: "PT56S",
  },
  shortVideo: {
    src: "/case-studies/dinamalar-ai-film-9x16.mp4",
    poster: "/case-studies/dinamalar-ai-film-short-thumb.jpg",
    title: "Dinamalar 75: one stamp, one face, 35 years",
    caption: "The same story edited for Reels and Shorts.",
    duration: "PT56S",
  },
  glance: [
    {
      label: "Client",
      value: "Dinamalar, Tamil daily newspaper (founded 1951)",
    },
    {
      label: "Occasion",
      value: "Dinamalar's 75th anniversary celebration, Valluvar Kottam, Chennai, September 2026",
    },
    {
      label: "Subject",
      value: "Founder T.V. Ramasubbaiyer and Dinamalar's journey",
    },
    {
      label: "Format",
      value: "23-minute AI documentary film, 16:9, Tamil",
    },
    {
      label: "What we did",
      value: "Research, character design, AI image and video generation, period art direction, ageing, edit",
    },
    {
      label: "Main tool",
      value: "Seedance for character-consistent video",
    },
  ],
  need: {
    heading: "What did Dinamalar ask for?",
    paragraphs: [
      "Dinamalar was turning 75. For the celebration, they wanted a film on their founder, T.V. Ramasubbaiyer, and the journey of building the paper from the first edition to today.",
      "The story covers more than three decades of one man's life. It needed to feel like a real period film, not a slideshow of old photos.",
    ],
  },
  challenge: {
    heading: "What made this hard?",
    paragraphs: [
      "We had almost nothing to work with. There were only a couple of photographs of him, and none were good enough to use. The best reference was a painting made for his India Post commemorative stamp.",
      "So the question was simple. How do you make a man act in a 23-minute film when all you have is one painted face?",
    ],
  },
  work: {
    heading: "How did we make it?",
    steps: [
      {
        title: "Built the face from the stamp",
        description: "We took face references from the stamp painting and made a character reference sheet for him. Before any scene was shot, Dinamalar approved a straight-facing portrait of him for every five years from 1950 to 1985.",
        image: {
          src: "/case-studies/tvr-age-progression-1950-1985.jpg",
          alt: "Eight reconstructed black-and-white portraits of T.V. Ramasubbaiyer, from 1950 to 1985, made from his India Post stamp painting.",
          caption: "The age sheet Dinamalar approved before production, 1950 to 1985.",
          width: 1728,
          height: 1024,
        },
      },
      {
        title: "Mapped him into every scene",
        description: "Using Seedance, we character-mapped that face so he looks like the same person in every shot.",
      },
      {
        title: "Researched every decade",
        description: "For each scene we checked how things really looked at the time. When he travels from Tirunelveli to Chennai in 1965, we looked up what that train and its bogie were like. The same went for the clothes, the streets, the presses, the telephones and the letters.",
      },
      {
        title: "Aged him slowly",
        description: "The film runs across 30 to 35 years of his life. Using the approved age sheet, his face changes a little in every decade, from a young man to an old one, and we built all of it without a single reference photo.",
      },
      {
        title: "Edited it into one film",
        description: "Black and white for the early years, colour as the paper grows, and a final scene that brings an old reader and a young reader to the same newspaper. The project took about 25 days from start to finish.",
      },
    ],
  },
  outcome: {
    heading: "Where was it shown?",
    paragraphs: [
      "The film was screened at Dinamalar's 75th anniversary celebration at Valluvar Kottam, Chennai, in September 2026. Vice President of India C.P. Radhakrishnan attended the event and released a commemorative postage stamp marking 75 years of Dinamalar.",
      "It was an honour for us to tell this story. We thank Dinamalar for trusting us with it.",
    ],
    linksLabel: "Press coverage",
    links: [
      {
        label: "DT Next",
        href: "https://www.dtnext.in/news/tamilnadu/cp-radhakrishnan-hails-dinamalars-role-at-postage-release",
      },
      {
        label: "PIB",
        href: "https://pib.gov.in/PressReleasePage.aspx?PRID=2307008",
      },
      {
        label: "DD News",
        href: "https://ddnews.gov.in/en/vice-president-radhakrishnan-releases-commemorative-postage-stamp-marking-dinamalars-75th-anniversary/",
      },
    ],
  },
  takeaways: [
    "You don't need a photo archive to make a biopic. One clear reference, like a stamp painting, can be turned into a consistent character.",
    "Period accuracy is what makes AI film believable. Trains, clothes and office props have to match the year on screen.",
    "Ageing a face decade by decade keeps the audience with the same person across a long story.",
  ],
  faqs: [
    {
      question: "Can EyeLevel make an AI documentary on a person with very few photos?",
      answer: "Yes. For Dinamalar's founder T.V. Ramasubbaiyer, our only usable reference was the painting on his India Post stamp. We built a character reference from it and used Seedance to keep his face consistent across a 23-minute film.",
    },
    {
      question: "How do you keep the same face across a long AI film?",
      answer: "We make a character reference first and then map that character into every scene. On the Dinamalar film we used Seedance for this, so the founder looks like one person from his young years to old age.",
    },
    {
      question: "Can you show someone ageing in an AI film?",
      answer: "Yes. In the Dinamalar film, the founder's face ages slowly across 30 to 35 years. We changed his look a little in every decade, without any reference photos for those ages.",
    },
    {
      question: "How accurate are the period details?",
      answer: "We research every scene. For the Dinamalar film we checked the trains, clothes, streets, printing presses, telephones and letters of each decade, including the 1965 train he took from Tirunelveli to Chennai.",
    },
  ],
  servicesUsed: [
    {
      label: "AI video production",
      href: "/services/ai-video-production",
    },
  ],
  cta: {
    heading: "Have a story your brand wants to tell on film?",
    line: "Tell us about it. After a quick call, we'll share a plan, a quote and a schedule.",
    button: "Get a quote",
    source: "case-study-dinamalar-ai-film",
  },
  transcript: {
    columns: ["Time", "Voiceover", "On screen"],
    rows: [
      [
        "0:00",
        "In September 2026, Dinamalar turned seventy-five.",
        "Case study · AI film. Dinamalar at 75",
      ],
      [
        "0:04",
        "For the celebration, they asked us to make a film on their founder, T.V. Ramasubbaiyer.",
        "The brief. A film on founder T.V. Ramasubbaiyer",
      ],
      [
        "0:09",
        "The hard part? We had almost no photos of him. Our main reference was a painting on his India Post stamp.",
        "The challenge. No usable photos. Only a stamp painting.",
      ],
      [
        "0:16",
        "From that one face, we built a character, and mapped him into every scene with Seedance.",
        "Character. Face built from the stamp, mapped in Seedance",
      ],
      [
        "0:21",
        "Then we researched every decade. The clothes, the streets, the presses, the telephones, the letters. Even the kind of train he took from Tirunelveli to Chennai in 1965.",
        "Period detail. Attire, streets, presses, letters, the 1965 train",
      ],
      [
        "0:32",
        "His face ages slowly across thirty-five years, with no photo to guide us.",
        "Ageing. One face, aged across 35 years",
      ],
      [
        "0:37",
        "Twenty-five days later, we had a twenty-three minute film.",
        "The film. 23 minutes, made in 25 days",
      ],
      [
        "0:40",
        "It premiered at Dinamalar's seventy-fifth anniversary at Valluvar Kottam, Chennai, with the Vice President of India in the audience.",
        "Premiere. Dinamalar's 75th anniversary, Valluvar Kottam, Chennai",
      ],
      [
        "0:47",
        "Thank you, Dinamalar, for trusting us with this story. Made by EyeLevel Growth Studio.",
        "Thank you, Dinamalar. End card: theeyelevelstudio.com",
      ],
    ],
  },
};
