import Image from "next/image";
import { ChevronRight } from "lucide-react";
import Countdown from "@/components/countdown";
import FAQ from "@/components/faq";

const sccCards = [
  {
    title: "Who",
    text: "Students and early-career builders who love shipping and competing.",
  },
  {
    title: "Why",
    text: "Showcase your skills, meet mentors, and earn recognition on stage.",
  },
  {
    title: "What",
    text: "A fast-paced coding challenge with real-world prompts and teams.",
  },
  {
    title: "How",
    text: "Register, form a team, and bring your best ideas to Info Days.",
  },
];

const faqItems = [
  {
    question: "How do I register for Info Days?",
    answer:
      "Use the registration form linked above. You will receive a confirmation email after submission.",
  },
  {
    question: "Do I need a team for the South Coding Cup?",
    answer:
      "Teams are recommended, but you can register solo and join a team on-site.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, charger, and any hardware you need for demos or builds.",
  },
  {
    question: "Is the event open to non-ENSA students?",
    answer: "Yes. Info Days welcomes students and creators from all campuses.",
  },
];

const schedule = [
  {
    day: "Day 1",
    date: "April 19",
    items: [
      "Opening keynote and partner welcome",
      "Workshops and demos",
      "South Coding Cup kickoff",
    ],
  },
  {
    day: "Day 2",
    date: "April 20",
    items: [
      "Mentor sessions and sprint check-ins",
      "Project showcases",
      "Awards + closing ceremony",
    ],
  },
];

const stats = [
  { label: "Participants", value: "700+" },
  { label: "Workshops", value: "12" },
  { label: "Speakers", value: "20" },
  { label: "Partners", value: "15" },
];

const sponsors = [
  "Aurore Labs",
  "Northwind",
  "Orion Tech",
  "Atlas Cloud",
  "Pixel Bay",
  "Nova Systems",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-primary-background text-primary-text">
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary-background to-primary-section" />

        <div className="container mx-auto z-10 flex flex-col items-center text-center">
          <div className="mb-8 motion-safe:animate-slide-up">
            <Image
              src="/images/infodays-logo.png"
              alt="Info Days 2025 Logo"
              width={250}
              height={250}
              className="object-contain"
              priority
            />
          </div>

          <p className="text-xs md:text-sm uppercase tracking-widest text-primary-highlight motion-safe:animate-slide-up [animation-delay:120ms]">
            April 19 &amp; 20
          </p>

          <h1 className="text-4xl md:text-7xl font-black tracking-tighter mb-4 motion-safe:animate-slide-up [animation-delay:240ms]">
            Info Days 2025
          </h1>

          <p className="text-lg md:text-2xl mb-8 text-primary-subtext motion-safe:animate-slide-up [animation-delay:360ms]">
            ENSA Agadir <span className="text-primary-highlight">×</span>{" "}
            Code212 <span className="text-primary-highlight">×</span> AppsClub
          </p>

          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdTsTWaRaPqcCLLI7j3X-zieYMj9IKgcdmyodeKL995qvo_fQ/viewform?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mb-12 motion-safe:animate-slide-up [animation-delay:480ms]"
          >
            Register for South Coding Cup
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </a>

          <div className="motion-safe:animate-slide-up [animation-delay:600ms]">
            <Countdown targetISO="2026-02-01T10:00:00+01:00" />
          </div>
        </div>
      </section>

      <section
        id="countdown"
        className="px-4 py-20 motion-safe:animate-slide-up"
      >
        <div className="container mx-auto text-center">
          <h2 className="section-title">Countdown</h2>
          <div className="title-underline mx-auto" />
          <p className="mt-4 text-primary-subtext">
            The clock is running. Lock your team and get ready to build.
          </p>
          <div className="mt-10 flex justify-center">
            <Countdown targetISO="2026-02-01T10:00:00+01:00" />
          </div>
        </div>
      </section>

      <section id="about" className="px-4 py-20 motion-safe:animate-slide-up">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="section-title">About Info Days</h2>
          <div className="title-underline mx-auto" />
          <p className="mt-6 text-primary-subtext text-lg">
            Info Days 2025 is a two-day tech celebration with talks, showcases,
            and hands-on challenges. Expect bold ideas, hands-on learning, and a
            spotlight on the builders shaping the region.
          </p>
        </div>
      </section>

      <section
        id="scc"
        className="px-4 py-20 motion-safe:animate-slide-up"
      >
        <div className="container mx-auto">
          <div className="text-center">
            <h2 className="section-title">South Coding Cup</h2>
            <div className="title-underline mx-auto" />
            <p className="mt-4 text-primary-subtext">
              A competitive build sprint designed for ambitious creators.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {sccCards.map((card) => (
              <div
                key={card.title}
                className="rounded-xl border border-white/10 bg-white/5 p-6 shadow-[0_0_18px_rgba(255,107,78,0.12)] backdrop-blur"
              >
                <h3 className="text-xl font-semibold tracking-tight text-primary-highlight">
                  {card.title}
                </h3>
                <p className="mt-3 text-primary-subtext">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="px-4 py-20 motion-safe:animate-slide-up">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="section-title">FAQ</h2>
            <div className="title-underline mx-auto" />
            <p className="mt-4 text-primary-subtext">
              Quick answers to help you prepare for the event.
            </p>
          </div>
          <div className="mt-10">
            <FAQ items={faqItems} />
          </div>
        </div>
      </section>

      <section
        id="schedule"
        className="px-4 py-20 motion-safe:animate-slide-up"
      >
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="section-title">Schedule</h2>
            <div className="title-underline mx-auto" />
            <p className="mt-4 text-primary-subtext">
              Two days of sessions, challenges, and community.
            </p>
          </div>
          <div className="mt-12 relative border-l border-white/10 pl-6">
            {schedule.map((day) => (
              <div key={day.day} className="relative mb-10 last:mb-0">
                <span className="absolute -left-[13px] top-2 h-4 w-4 rounded-full bg-primary-highlight shadow-[0_0_16px_rgba(255,107,78,0.6)]" />
                <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <p className="text-xs uppercase tracking-widest text-primary-highlight">
                    {day.date}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                    {day.day}
                  </h3>
                  <ul className="mt-4 space-y-2 text-primary-subtext">
                    {day.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="stats" className="px-4 py-20 motion-safe:animate-slide-up">
        <div className="container mx-auto">
          <div className="text-center">
            <h2 className="section-title">Stats &amp; Sponsors</h2>
            <div className="title-underline mx-auto" />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur"
              >
                <div className="text-3xl font-mono font-bold text-primary-highlight">
                  {stat.value}
                </div>
                <p className="mt-2 text-primary-subtext">{stat.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-5 text-center text-primary-subtext backdrop-blur"
              >
                {sponsor}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
