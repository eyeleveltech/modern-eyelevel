import type { FaqEntry } from "@/hooks/schemas";

/** Words for the Education page, as supplied. Pictures are in public/education. */

export const EDUCATION_URL =
  "https://theeyelevelstudio.com/who-we-grow/education";

export const educationSeo = {
  title: "Education Marketing Agency in Chennai | EyeLevel",
  description:
    "Admission marketing for preschools, schools, colleges and coaching institutes. Films, ads, SEO, hoardings, open days and follow-up from one team in Chennai.",
};

export const EDUCATION_WHATSAPP =
  "https://wa.me/919789099499?text=Hi%2C%20I%27d%20like%20to%20talk%20about%20admissions%20for%20my%20institute";

export interface Institute {
  id: string;
  name: string;
  /** What the family asks itself. */
  question: string;
  image: string;
  alt: string;
  whoDecides: string;
  whatWeShow: string[];
  whereWeShow: string;
}

export const institutes: Institute[] = [
  {
    id: "preschools",
    name: "Preschools and daycares",
    question: "Will my child be safe and happy here?",
    image: "preschool",
    alt: "Preschool teacher and children being filmed in a classroom",
    whoDecides:
      "Both parents, and often the grandparents. Most of them live or work close by.",
    whatWeShow: [
      "The teachers who will hold their child’s hand",
      "A normal day: arrival, food, play, nap and pick-up",
      "Cameras, gates and who is allowed to collect the child",
    ],
    whereWeShow:
      "Google Maps, Meta ads around your centre, Instagram and a visit day for parents.",
  },
  {
    id: "schools",
    name: "Schools",
    question: "Will my child do well here?",
    image: "parent-testimonial",
    alt: "Parents speaking on camera for a school film",
    whoDecides:
      "Parents. They compare a few schools and ask people they know before they visit.",
    whatWeShow: [
      "Teachers and how a class really runs",
      "Board, results, sports and transport, stated clearly",
      "Parents of children who already study there",
    ],
    whereWeShow:
      "Google Search, your website, reviews, Meta ads by area, hoardings and open days.",
  },
  {
    id: "colleges",
    name: "Colleges and universities",
    question: "Will I get a good career and a good campus life?",
    image: "student-testimonial",
    alt: "College student being filmed on the campus steps",
    whoDecides:
      "The student chooses first. The parent checks the fees, the place and the placements.",
    whatWeShow: [
      "Each course on its own page, with what happens after it",
      "Campus, hostel, clubs and labs on film",
      "Placement facts your college can prove",
    ],
    whereWeShow:
      "Instagram and YouTube for students, Google and ChatGPT for both, and campus visits.",
  },
  {
    id: "coaching",
    name: "Coaching and training institutes",
    question: "Will this help me clear the exam or get the job?",
    image: "searching-online",
    alt: "Student comparing institutes on a laptop at night",
    whoDecides:
      "The student or the working professional. For school students, the parent pays.",
    whatWeShow: [
      "Who teaches, and how they explain a hard topic",
      "Batch size, timings and test plan",
      "Real past results, with the student’s permission",
    ],
    whereWeShow:
      "Google Search by exam and area, YouTube lessons, Meta ads and demo classes.",
  },
];

export const admissionSteps = [
  {
    name: "Enquiry",
    wrong:
      "Forms from other cities, job seekers and people who tapped by mistake",
    fix: "The form asks the grade or course, the area and the year. Ads run where your families live.",
  },
  {
    name: "First reply",
    wrong:
      "Nobody calls back until the family has spoken to two other institutes",
    fix: "An AI agent or WhatsApp bot answers the first questions and passes the family to your counsellor.",
  },
  {
    name: "Campus visit",
    wrong: "The visit is booked and then forgotten",
    fix: "A reminder goes out with the map, the time and the name of the person they’ll meet.",
  },
  {
    name: "Decision",
    wrong: "The family goes quiet while it compares",
    fix: "We send what they asked about: fees, transport, placements or a parent’s own words.",
  },
  {
    name: "Admission",
    wrong: "Nobody knows which ad or hoarding brought this student",
    fix: "Each admission is marked against its source, so next year’s budget goes to the right place.",
  },
];

export type PhaseId = "ready" | "main" | "last" | "visible";

export const phases: { id: PhaseId; name: string; text: string }[] = [
  {
    id: "ready",
    name: "Get ready",
    text: "Film the campus, fix the website, Google profile and reviews, and set up tracking.",
  },
  {
    id: "main",
    name: "Main season",
    text: "Ads, hoardings, open days and quick follow-up, all running together.",
  },
  {
    id: "last",
    name: "Last seats",
    text: "Go back to families who asked but didn’t decide.",
  },
  {
    id: "visible",
    name: "Stay visible",
    text: "Regular posts, reviews and SEO, so you don’t start from zero.",
  },
];

/** The admission year runs from August to July. */
export const admissionMonths = [
  "August",
  "September",
  "October",
  "November",
  "December",
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
];

/** Each phase lasts `months` months and starts where the one before it ends. */
export const seasons: {
  name: string;
  spans: { phase: PhaseId; months: number }[];
}[] = [
  {
    name: "Preschools",
    spans: [
      { phase: "ready", months: 3 },
      { phase: "main", months: 4 },
      { phase: "last", months: 4 },
      { phase: "visible", months: 1 },
    ],
  },
  {
    name: "Schools",
    spans: [
      { phase: "ready", months: 3 },
      { phase: "main", months: 4 },
      { phase: "last", months: 3 },
      { phase: "visible", months: 2 },
    ],
  },
  {
    name: "Colleges",
    spans: [
      { phase: "last", months: 1 },
      { phase: "visible", months: 1 },
      { phase: "ready", months: 3 },
      { phase: "main", months: 6 },
      { phase: "last", months: 1 },
    ],
  },
  {
    name: "Coaching",
    spans: [
      { phase: "last", months: 1 },
      { phase: "visible", months: 5 },
      { phase: "ready", months: 2 },
      { phase: "main", months: 3 },
      { phase: "last", months: 1 },
    ],
  },
];

export const campaigns = [
  {
    id: "open",
    name: "Admissions open",
    text: "One clear message across your film, ads, website and hoardings.",
  },
  {
    id: "visit",
    name: "Open day or campus visit",
    text: "We promote it, take the bookings, send reminders and film the day.",
  },
  {
    id: "demo",
    name: "Demo class",
    text: "For coaching and training institutes. The student tries a class before paying.",
  },
  {
    id: "test",
    name: "Scholarship or entrance test",
    text: "A sign-up page, ads by course and city, and follow-up after the test.",
  },
  {
    id: "results",
    name: "Results and placements",
    text: "Share what your students did, with their permission and the right numbers.",
  },
  {
    id: "branch",
    name: "New branch or new course",
    text: "Tell the families around it before the doors open.",
  },
];

export const educationServices: {
  name: string;
  text: string;
  links: { label: string; href: string }[];
}[] = [
  {
    name: "Films and content",
    text: "Campus films, classroom reels, student and parent stories, and your daily social media.",
    links: [
      { label: "AI video production", href: "/services/ai-video-production" },
      {
        label: "Social media management",
        href: "/services/social-media-management",
      },
    ],
  },
  {
    name: "Google, Meta and ChatGPT ads",
    text: "Planned by course, grade and distance from your campus.",
    links: [
      {
        label: "Performance marketing",
        href: "/services/performance-marketing",
      },
      { label: "ChatGPT ads", href: "/services/chatgpt-ads" },
    ],
  },
  {
    name: "Search and AI answers",
    text: "Your website, course pages, reviews and a Google profile for each campus.",
    links: [{ label: "SEO, AEO and GEO", href: "/services/seo-aeo-geo" }],
  },
  {
    name: "Admission pages and websites",
    text: "Pages that answer the family’s questions and make it easy to enquire.",
    links: [{ label: "Web development", href: "/services/web-development" }],
  },
  {
    name: "Hoardings, bus backs and screens",
    text: "On the roads your families use, in the same look as your ads.",
    links: [],
  },
  {
    name: "Open days and events",
    text: "Planning, stage, crew and filming.",
    links: [{ label: "Event management", href: "/services/event-management" }],
  },
  {
    name: "AI calling and WhatsApp",
    text: "Answers common questions and books visits, day or night.",
    links: [{ label: "AI agents", href: "/services/agentic-ai" }],
  },
  {
    name: "CRM and reports",
    text: "Enquiries, visits and admissions in one place, by source.",
    links: [
      {
        label: "Custom software and CRM",
        href: "/services/custom-software-development",
      },
    ],
  },
];

export const readinessChecks = [
  "Our admission page says who to call and what happens next",
  "Every campus has its own Google profile with new photos",
  "Parents have left reviews this year",
  "We have a film that shows our real campus and teachers",
  "New enquiries get a reply on the same day",
  "We remind families before their campus visit",
  "We know which ad or hoarding brought each admission",
  "ChatGPT gives correct details when we ask about our institute",
];

export function readinessMessage(ticked: number): string {
  if (ticked === 0)
    return "Tick the ones you have, and we’ll tell you where to begin.";
  if (ticked < 4)
    return "Fix these basics first. Ads will work harder once they’re in place.";
  if (ticked < readinessChecks.length)
    return "You have a good base. The boxes you left empty are the place to begin.";
  return "You’re ready. Now it’s about reaching more of the right families.";
}

export const honestPoints = [
  {
    name: "We can’t promise admissions",
    text: "Your fees, location, seats and counsellors matter too. We’ll tell you which part marketing can change.",
  },
  {
    name: "We don’t make up results",
    text: "No invented ranks, reviews or placement numbers. If you can’t prove it, we won’t put it in an ad.",
  },
  {
    name: "Children need consent",
    text: "We use a child’s photo, video or marks only after the parent agrees in writing.",
  },
  {
    name: "We don’t have a school case study yet",
    text: "We’ve shown you the closest work we have. You can ask us anything about it.",
  },
];

/** The form's own questions. The answers show under the lead in the admin panel. */
export const instituteTypes = [
  "Preschool or daycare",
  "School",
  "College or university",
  "Coaching or training institute",
  "Other",
];

export const helpOptions = [
  "More enquiries",
  "Better enquiries",
  "Campus visits and follow-up",
  "Films and content",
  "All of these",
];

export const educationFaqs: FaqEntry[] = [
  {
    question: "What does an education marketing agency do?",
    answer:
      "It helps an institute reach the right families and turn enquiries into admissions. EyeLevel does this with films, social media, Google and Meta ads, SEO, websites, hoardings, open days and follow-up on calls and WhatsApp.",
  },
  {
    question: "When should we start marketing for admissions?",
    answer:
      "Before families begin to compare. For many preschools and schools in Chennai, that means getting ready before November. Colleges usually prepare before January, and coaching institutes before the exams end. Tell us your dates and we’ll plan from there.",
  },
  {
    question: "Are Google Ads or Meta ads better for school admissions?",
    answer:
      "Google reaches parents who are already searching for a school. Meta shows your school to parents nearby who haven’t started. Most institutes need both. We compare them by visits and admissions, not only by the number of enquiries.",
  },
  {
    question: "How do you stop fake or wrong enquiries?",
    answer:
      "We limit the ads to the right areas and ask the grade or course, area and joining year in the form. Phone numbers can be checked too. You’ll get fewer enquiries this way, but more of them will be worth a call.",
  },
  {
    question: "Can you track an enquiry up to admission?",
    answer:
      "Yes, if your team marks visits and admissions in the CRM or a shared sheet. We connect that with the ad, page, call or hoarding the family came from.",
  },
  {
    question: "We have more than one campus. Can you handle that?",
    answer:
      "Yes. Each campus gets its own Google profile, page, ad area and report. The brand look stays the same everywhere.",
  },
  {
    question: "Can you make our ads in Tamil and English?",
    answer:
      "Yes. We can plan films, ads, pages and WhatsApp replies in both. Tell us which language your parents use when they call you.",
  },
  {
    question: "Can parents find us on ChatGPT and Google AI answers?",
    answer:
      "They can, and it helps when your website, Google profile and reviews all give the same facts. We work on those and also run ChatGPT ads. Nobody can promise a fixed place in an AI answer.",
  },
  {
    question: "Will an AI agent replace our counsellors?",
    answer:
      "No. It answers common questions, notes the grade or course and books a visit. When a family wants to talk to a person, it goes to your counsellor.",
  },
  {
    question: "Can you use photos and videos of our students?",
    answer:
      "Yes, with written consent. For children, a parent has to agree first. We can also film classrooms and activities without showing faces.",
  },
  {
    question: "How much does education marketing cost?",
    answer:
      "It depends on your campuses, the courses or grades you want to fill, the cities you want to reach, and how much filming or outdoor media you need. The ad budget is paid by you and kept separate from our fee. Share your details and we’ll send a quote.",
  },
  {
    question: "Do you work with institutes outside Chennai?",
    answer:
      "Yes. We’re based in Ekkatuthangal, Chennai, and work with clients across India. Our crew travels for shoots.",
  },
];

export const educationReads = [
  { label: "Case study: Da One Sports", href: "/case-studies/da-one-sports" },
  {
    label: "Admission season playbook for colleges and coaching institutes",
    href: "/blog/admission-season-marketing-playbook-for-colleges-and-coaching-institutes",
  },
  {
    label: "Engineering college admissions marketing",
    href: "/blog/engineering-college-admissions-marketing-blueprint",
  },
  {
    label: "Why preschool and daycare admissions are a marketing problem",
    href: "/blog/why-preschool-and-daycare-admissions-are-a-marketing-problem",
  },
];
