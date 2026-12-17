import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll } from "framer-motion";
import {
  Handshake,
  ArrowRight,
  Linkedin,
  Lightbulb,
  GraduationCap,
  LockKeyhole,
  Eye,
  EyeOff,
  Sparkles,
  BrainCircuit,
  Megaphone,
  MonitorCog,
} from "lucide-react";
import CTABanner from "@/components/marketing/CTABanner";
import PageMeta from "@/components/marketing/PageMeta";
import FadeIn from "@/components/marketing/FadeIn";
import TeamLanyardRail, {
  type TeamLanyardMember,
} from "@/components/marketing/TeamLanyardRail";
import AnimatedBeam from "@/components/animata/background/animated-beam";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const values = [
  {
    title: "Outcome ownership",
    description:
      "We measure success by operating metrics like cycle time, cost-to-serve, and quality, not by demos shipped.",
  },
  {
    title: "Enterprise discipline",
    description:
      "Security, compliance, and auditability are first-class constraints from discovery through production.",
  },
  {
    title: "Accelerated delivery",
    description:
      "Proprietary products like TrizenHR and TrizenDialog compress delivery without sacrificing production readiness.",
  },
  {
    title: "Partnership model",
    description:
      "We embed with your business and technology leaders, transferring capability rather than creating vendor lock-in.",
  },
];

const businessDivisions = [
  {
    icon: MonitorCog,
    title: "Trizen Technologies",
    description:
      "IT consulting, custom software development and digital solutions.",
  },
  {
    icon: BrainCircuit,
    title: "Trizen AI",
    description:
      "AI solutions, machine learning and intelligent automation.",
  },
  {
    icon: Megaphone,
    title: "Trizen Marketing",
    description:
      "Digital marketing, SEO, branding and business promotion.",
  },
  {
    icon: GraduationCap,
    title: "Trizen Academy",
    description:
      "Professional training, academic projects, research and mentorship.",
  },
] as const;

const culturePrinciples = [
  {
    icon: Lightbulb,
    title: "Innovation with purpose",
    description:
      "We explore new tools and approaches, but adopt only what solves a real need and creates measurable value.",
  },
  {
    icon: Handshake,
    title: "Collaboration over silos",
    description:
      "We work openly with clients and across disciplines, bringing business, product, engineering, and operations into the same conversation.",
  },
  {
    icon: GraduationCap,
    title: "Continuous learning",
    description:
      "We share knowledge, reflect on outcomes, and improve our craft through practice, feedback, and responsible experimentation.",
  },
] as const;

const trustPrinciples = [
  {
    icon: Sparkles,
    title: "Responsible AI",
    description:
      "We design for human oversight, evaluate outputs, and keep important decisions accountable and understandable.",
  },
  {
    icon: LockKeyhole,
    title: "Security by design",
    description:
      "Access controls, secure integrations, privacy boundaries, and auditability are built into the delivery process.",
  },
  {
    icon: EyeOff,
    title: "Privacy and data care",
    description:
      "We minimize data use, define clear ownership, and build controls around the information entrusted to our systems.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "We communicate decisions, limitations, trade-offs, and results plainly throughout discovery, delivery, and operations.",
  },
] as const;

const teamMembers: TeamLanyardMember[] = [
  {
    id: "nuka-raju",
    name: "Nuka Raju Neradabilli",
    role: "Team member",
    href: "https://www.linkedin.com/in/nukarajuneradabilli/",
    initials: "NRN",
    drop: 12,
    tone: "indigo",
  },
  {
    id: "kota-venkatesh",
    name: "Kota Venkatesh",
    role: "Team member",
    href: "https://www.linkedin.com/in/kota-venkatesh7893/",
    initials: "KV",
    drop: 26,
    tone: "blue",
  },
  {
    id: "gowrisankar",
    name: "Gowrisankar Allam",
    role: "Team member",
    href: "https://www.linkedin.com/in/gowrisankar-allam/",
    initials: "GA",
    drop: 8,
    tone: "violet",
  },
  {
    id: "divya",
    name: "Divya Maddipati",
    role: "Team member",
    href: "https://www.linkedin.com/in/divyamaddipati/",
    initials: "DM",
    drop: 20,
    tone: "indigo",
  },
  {
    id: "deepak",
    name: "Deepak Bonthu",
    role: "Team member",
    href: "https://www.linkedin.com/in/deepak-bonthu-610971340/",
    initials: "DB",
    drop: 30,
    tone: "blue",
  },
  {
    id: "asish",
    name: "Asish Venkat Avvaru",
    role: "Team member",
    href: "https://www.linkedin.com/in/asishvenkat-avvaru-7b4a9b2bb/",
    initials: "AVA",
    drop: 16,
    tone: "violet",
  },
];

function ValuesTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  return (
    <section
      className="mt-14 border-t border-zinc-200 pt-10 md:mt-20 md:pt-14"
      aria-labelledby="principles-heading"
    >
      <FadeIn className="mb-8 md:mb-10">
        <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
          Our values
        </p>
        <h3
          id="principles-heading"
          className="max-w-2xl text-2xl font-semibold tracking-[-0.035em] text-zinc-900 md:text-3xl"
        >
          The principles behind our work
        </h3>
      </FadeIn>
      <div ref={timelineRef} className="relative mx-auto max-w-4xl">
        <div
          className="absolute bottom-8 left-[15px] top-8 w-px bg-indigo-200 md:left-1/2"
          aria-hidden
        >
          <motion.div
            className="h-full origin-top bg-indigo-600"
            style={{ scaleY: reducedMotion ? 1 : scrollYProgress }}
          />
        </div>
        <ol className="space-y-5 md:space-y-7">
          {values.map((value, index) => {
            return (
              <FadeIn
                key={value.title}
                as="li"
                delay={index * 0.06}
                className="relative grid grid-cols-[32px_minmax(0,1fr)] items-start gap-4 md:grid-cols-[1fr_48px_1fr] md:gap-0"
              >
                <motion.span
                  initial={reducedMotion ? false : { scale: 0.55, opacity: 0.45 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.65 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.4,
                    delay: reducedMotion ? 0 : index * 0.05,
                    ease: "easeOut",
                  }}
                  aria-hidden="true"
                  className="relative z-10 mt-5 flex h-8 w-8 items-center justify-center rounded-full border-4 border-slate-50 bg-indigo-600 font-mono text-[9px] font-semibold text-white shadow-[0_0_0_1px_rgba(99,102,241,0.25)] md:col-start-2 md:row-start-1 md:justify-self-center"
                >
                  {String(index + 1).padStart(2, "0")}
                </motion.span>
                <article
                  className={`col-start-2 rounded-xl border border-zinc-200 bg-white/90 p-5 md:row-start-1 md:p-6 ${
                    index % 2 === 0
                      ? "border-l-2 border-l-indigo-400 md:col-start-3"
                      : "border-l-2 border-l-indigo-400 md:col-start-1 md:border-l md:border-r-2 md:border-r-indigo-400 md:text-right"
                  }`}
                >
                  <h4 className="mb-2 text-lg font-semibold tracking-[-0.025em] text-zinc-900 md:text-xl">
                    {value.title}
                  </h4>
                  <p className="text-sm leading-6 text-zinc-600 md:text-[15px]">
                    {value.description}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

const About = () => {
  return (
    <>
      <PageMeta
        title="About Trizen | Technology Solutions Partner"
        titleSuffix=""
        path="/about"
        description={`${siteConfig.name} is a technology solutions and AI-led digital transformation partner for startups, SMEs, and established businesses.`}
      />

      {/* 1. About Trizen - Hero */}
      <section
        className="border-b border-zinc-200 bg-white"
        aria-labelledby="about-trizen-heading"
      >
        <AnimatedBeam className="pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24">
          <div className="container mx-auto max-w-6xl px-4">
            <FadeIn className="mx-auto max-w-4xl text-center">
              <p className="mb-4 font-mono text-xs font-medium uppercase tracking-[0.16em] text-indigo-600">
                About Trizen
              </p>
              <h1
                id="about-trizen-heading"
                className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-zinc-950 sm:text-5xl md:text-[64px]"
              >
                Technology with purpose.
                <span className="block text-indigo-600">Built for real-world impact.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 md:text-xl">
                We help businesses turn AI, software, automation, and data into practical
                solutions that improve how they operate and grow.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="btn-book rounded-lg px-5">
                  <Link to="/contact">
                    Let's build together
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-lg px-5">
                  <Link to="/case-studies">Explore our work</Link>
                </Button>
              </div>
            </FadeIn>
          </div>
        </AnimatedBeam>
      </section>

      {/* 2. What Is Trizen? */}
      <section
        className="border-b border-zinc-200 bg-white py-12 md:py-16"
        aria-labelledby="what-is-trizen-question"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <dl>
            <FadeIn className="grid gap-6 md:grid-cols-[0.8fr_1.2fr] md:items-start md:gap-16">
              <dt>
                <h2
                  id="what-is-trizen-question"
                  className="font-serif text-4xl font-normal leading-tight tracking-normal text-zinc-900 md:text-5xl"
                >
                  What is Trizen?
                </h2>
              </dt>
              <dd className="max-w-[42rem] text-base leading-relaxed text-zinc-800 md:text-lg">
                Trizen Technologies helps businesses solve practical challenges through AI, software,
                automation, and digital solutions. We advise, design, build, and integrate products
                around real needs, bringing accountable delivery and long-term ownership to startups,
                SMEs, and established organizations.
              </dd>
            </FadeIn>
          </dl>
        </div>
      </section>

      {/* 3. Our Business Divisions */}
      <section
        className="border-b border-zinc-200 bg-slate-50 py-12 md:py-16"
        aria-labelledby="business-divisions-heading"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <FadeIn className="mx-auto mb-8 max-w-3xl text-center">
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
              Our Businesses
            </p>
            <h2
              id="business-divisions-heading"
              className="text-3xl font-semibold tracking-[-0.035em] text-zinc-900 md:text-4xl"
            >
              Our Business Divisions
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
              These specialised divisions operate under Trizen Ventures to deliver
              focused expertise across technology, AI, marketing and education.
            </p>
          </FadeIn>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {businessDivisions.map((division, index) => (
              <FadeIn
                key={division.title}
                delay={index * 0.06}
                className="card-sheen glass-panel-light card-lift-light rounded-2xl p-6"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                  <division.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">
                  {division.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">
                  {division.description}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Mission, Vision & Values */}
      <section
        className="border-b border-zinc-200 bg-slate-50 py-14 md:py-20"
        aria-labelledby="mission-heading"
      >
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-center md:gap-14">
            <FadeIn className="py-1 md:py-4">
              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                Our purpose
              </p>
              <h2
                id="mission-heading"
                className="mb-4 text-3xl font-semibold tracking-[-0.04em] text-zinc-900 md:text-5xl"
              >
                Our Mission
              </h2>
              <p className="max-w-2xl border-l-2 border-indigo-400 pl-5 text-lg font-medium leading-relaxed text-zinc-700 md:text-xl">
                {siteConfig.mission}
              </p>
            </FadeIn>

            <FadeIn
              delay={0.08}
              className="border-t border-zinc-200 pt-7 md:border-l md:border-t-0 md:py-4 md:pl-10"
            >
              <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                Looking ahead
              </p>
              <h3 className="mb-3 text-xl font-semibold tracking-[-0.025em] text-zinc-900 md:text-2xl">
                Our Vision
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
                {siteConfig.vision}
              </p>
            </FadeIn>
          </div>
          <ValuesTimeline />
        </div>
      </section>

      {/* 4. The People Behind Trizen */}
      <section className="border-b border-zinc-200 bg-white py-12 md:py-16" aria-labelledby="people-heading">
        <div className="container mx-auto max-w-6xl px-4">
          <FadeIn className="mx-auto mb-8 max-w-3xl text-center">
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
              Our People
            </p>
            <h2 id="people-heading" className="text-2xl font-semibold tracking-[-0.03em] text-zinc-900 md:text-3xl">
              The people behind Trizen
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
              Our work is shaped by people who combine practical thinking,
              technical depth, and a strong sense of ownership.
            </p>
          </FadeIn>
          <TeamLanyardRail members={teamMembers} />
          <FadeIn className="mt-6 flex flex-col items-center justify-center gap-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-center sm:flex-row sm:text-left">
            <p className="max-w-2xl text-sm leading-relaxed text-zinc-600">
              Explore our current leadership, team members, and professional updates on LinkedIn.
            </p>
            <Button asChild variant="outline" className="shrink-0 rounded-lg border-zinc-300">
              <a href={siteConfig.linkedInHref} target="_blank" rel="noopener noreferrer">
                <Linkedin className="mr-2 h-4 w-4" aria-hidden />
                View Trizen on LinkedIn
              </a>
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* 5. Our Culture & Philosophy */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-12 md:py-16" aria-labelledby="culture-heading">
        <div className="container mx-auto max-w-6xl px-4">
          <FadeIn className="mx-auto mb-8 max-w-3xl text-center">
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
              Our Culture &amp; Philosophy
            </p>
            <h2 id="culture-heading" className="text-2xl font-semibold tracking-[-0.03em] text-zinc-900 md:text-3xl">
              How we think and work
            </h2>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-3">
            {culturePrinciples.map((principle, index) => (
              <FadeIn
                key={principle.title}
                delay={index * 0.06}
                className="card-sheen glass-panel-light card-lift-light rounded-2xl p-6"
              >
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                  <principle.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-600">{principle.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Responsible Technology & Trust */}
      <section className="border-b border-zinc-200 bg-white py-12 md:py-16" aria-labelledby="trust-heading">
        <div className="container mx-auto max-w-6xl px-4">
          <FadeIn className="mx-auto mb-8 max-w-3xl text-center">
            <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
              Responsible Technology &amp; Trust
            </p>
            <h2 id="trust-heading" className="text-2xl font-semibold tracking-[-0.03em] text-zinc-900 md:text-3xl">
              Trust is designed into our work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-600 md:text-lg">
              We build with clear boundaries around people, data, systems, and
              accountability—especially when AI is part of the solution.
            </p>
          </FadeIn>
          <div className="grid gap-4 md:grid-cols-2">
            {trustPrinciples.map((principle, index) => (
              <FadeIn
                key={principle.title}
                delay={index * 0.06}
                className="card-sheen glass-panel-light rounded-2xl p-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100">
                  <principle.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900">{principle.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-600">{principle.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Let's Build What's Next */}
      <CTABanner
        eyebrow="Let's Build What's Next"
        title="Turn your next technology challenge into measurable progress."
        description="Talk to our team about your AI roadmap, operating constraints, and the outcomes you want to achieve."
        primaryLabel="Start a Conversation"
        primaryHref="/contact"
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />

      {/* 8. Our Journey - Future addition */}
      <section className="border-b border-zinc-200 bg-zinc-50 py-12 md:py-16" aria-labelledby="journey-heading">
        <div className="container mx-auto max-w-6xl px-4">
          <FadeIn className="flex flex-col justify-between gap-6 rounded-2xl border border-dashed border-zinc-300 bg-white p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-3xl">
              <p className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-indigo-600">
                Our Journey
              </p>
              <h2 id="journey-heading" className="text-2xl font-semibold tracking-[-0.03em] text-zinc-900">
                The story continues
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 md:text-base">
                Milestones, key moments, and the path ahead will be documented
                here as Trizen grows.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-indigo-700">
              Coming next
            </span>
          </FadeIn>
        </div>
      </section>
    </>
  );
};

export default About;
