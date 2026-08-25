import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Hero from "@/components/Hero";
import LocalPreviewPanel from "@/components/LocalPreviewPanel";
import Seo from "@/components/Seo";
import SiteLayout from "@/components/SiteLayout";
import StatsSection from "@/components/StatsSection";
import { Button } from "@/components/ui/button";
import { pageSeo } from "@/lib/seo";

const capabilities = [
  {
    title: "Let the work happen on its own.",
    description:
      "Your team shouldn't repeat the same steps across different tools. We connect what you already use and run the process from start to finish.",
    tags: ["n8n", "System Integration", "Custom Workflows"],
    image: "/Intelligent Automation.jpeg",
  },
  {
    title: "See what needs attention today.",
    description:
      "Instead of spending hours in spreadsheets, you get a simple view of what is happening in the business and what to act on.",
    tags: ["LLM Pipelines", "Data Synthesis", "Analytics"],
    image: "/Data & Reporting.jpeg",
  },
  {
    title: "Let AI handle the questions you hear every day.",
    description:
      "We train it on your documents, FAQs and past conversations. Customers get quick answers. Your team only takes the ones that need a person.",
    tags: ["Voice AI", "Chat Agents", "Support"],
    image: "/Customer Interaction.jpeg",
  },
];

const selectedProjects = [
  {
    title: "Custom AI Systems",
    description:
      "Bespoke AI integrations for coaching platforms, professional services, and enterprise teams. If your workflow is unique, your system should be too.",
    tags: ["Custom Build", "Enterprise", "Industry-Specific"],
    image: "/Custom AI Systems.jpeg",
  },
  {
    title: "AI Voice Agents",
    description:
      "Intelligent voice support for customer service and sales. Deploy AI-powered phone systems that handle inquiries, qualify prospects, and escalate complex issues instantly.",
    tags: ["Voice AI", "Sales", "Customer Service"],
    image: "/AI Voice Agents.jpeg",
  },
  {
    title: "Lead Qualification",
    description:
      "Automated lead scoring and engagement flows that surface your hottest prospects, personalise outreach, and feed your sales team only the leads worth chasing.",
    tags: ["Lead Scoring", "CRM Integration", "Sales Automation"],
    image: "/Lead Qualification.jpeg",
  },
  {
    title: "AI-Generated Media",
    description:
      "On-brand visual content created in minutes. Your logos, palette, and tone — multiplied across campaigns without a designer bottleneck.",
    tags: ["Image Generation", "Brand Content", "Creative AI"],
    image: "/AI-Generated Media.jpeg",
  },
  {
    title: "AI Chatbots",
    description:
      "Multi-lingual, context-aware customer support bots that never sleep, never lose patience, and always answer exactly the way your brand would.",
    tags: ["Chatbot", "NLP", "Multi-Language"],
    image: "/AI Chatbots.jpeg",
  },
  {
    title: "Content Automation",
    description:
      "Automated content lifecycle at scale — from research and scripting to scheduling and distribution across YouTube, Instagram, and beyond.",
    tags: ["YouTube", "Instagram", "Content Pipeline"],
    image: "/Content Automation.jpeg",
  },
];

const processSteps = [
  {
    label: "01 / Discovery",
    title: "The Deep Dive",
    description: "We map how your team actually works — and where time is leaking.",
  },
  {
    label: "02 / Strategy",
    title: "The Blueprint",
    description: "A plain plan: what we build, how long, and what it saves.",
  },
  {
    label: "03 / Execution",
    title: "The Build",
    description: "We plug into the tools you already use. No new stack to learn.",
  },
  {
    label: "04 / Scaling",
    title: "The Handoff",
    description: "We train your team and keep the workflows running.",
  },
];

const principles = [
  "We start with the workflow. The AI part comes after.",
  "If we can't save you time or money, we won't pitch you a build.",
  "Built around how your business already runs — not a copy-paste template.",
];

const Home = () => {
  return (
    <SiteLayout>
      <Seo {...pageSeo.home} />
      <Hero />
      {import.meta.env.DEV && <LocalPreviewPanel />}

      <div className="black-band" aria-hidden="true" />

      {/* ── CORE PROBLEM ───────────────────────────────────────────── */}
      <section data-lp-section="core" className="container py-16 sm:py-24 font-sans">
        {/* Centered heading */}
        <div className="text-center mb-16 space-y-5">
          <span className="eyebrow">The Core Problem</span>
          <h2 className="display-title mx-auto max-w-4xl text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
            Your team is too expensive to be doing <span className="accent-word">robot work.</span>
          </h2>
          <p className="max-w-2xl mx-auto text-sm leading-8 text-muted-foreground sm:text-base">
            Your team spends hours moving data, replying to the same emails, and repeating the same tasks. AI can handle much of this in the background. We build systems around how your business already works.
          </p>
        </div>

        {/* Premium colored capability cards */}
        <div className="grid gap-10 lg:grid-cols-3">
          {capabilities.map((cap) => {
            return (
              <article
                key={cap.title}
                className="group flex flex-col overflow-hidden bg-black"
              >
                <div className="relative h-56 overflow-hidden bg-black sm:h-64">
                  <img
                    src={cap.image}
                    alt={cap.title}
                    className="polish-vignette h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-grow flex-col pt-6">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">
                    Core capability
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
                    {cap.title}
                  </h3>
                  <p className="mt-4 flex-grow text-sm leading-7 text-white/60">
                    {cap.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-white/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="black-band" aria-hidden="true" />

      <section className="relative bg-black px-[2cm]" aria-label="Workspace">
        <div className="relative">
          <img
            src="/hero/second-hero-portrait.jpg"
            alt=""
            width={682}
            height={1024}
            decoding="async"
            className="lp-second-still h-auto w-full lg:hidden"
          />
          <img
            src="/hero/second-hero.jpg?v=4"
            alt=""
            width={1536}
            height={1024}
            decoding="async"
            className="lp-second-still hidden h-auto w-full lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 sm:h-32"
            style={{ background: "linear-gradient(to bottom, transparent, #052e3a)" }}
          />
        </div>
        <div className="still-fade h-28 sm:h-36 lg:h-44" aria-hidden="true" />
      </section>

      <div data-lp-section="stats">
        <StatsSection />
      </div>

      <div className="black-band" aria-hidden="true" />

      {/* ── OUR SERVICES / FEATURED CASES ─────────────────────────── */}
      <section data-lp-section="services" className="bg-black py-16 font-sans sm:py-24">
        <div className="container mb-16 space-y-4 text-center">
          <h2 className="display-title text-[clamp(3rem,8vw,7rem)] font-semibold leading-[1] tracking-tight text-foreground">
            Our <span className="accent-word">services</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Six high-impact AI engagements. Each one built for measurable output,
            not demos.
          </p>
        </div>

        <div className="space-y-0">
          {selectedProjects.map((project) => {
            return (
              <article key={project.title} className="group bg-black pt-12 sm:pt-20">
                <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] md:gap-6 lg:px-8">
                  <div className="order-last flex flex-col justify-center md:order-none">
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-primary">
                      Featured Service
                    </p>
                    <h3 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-white lg:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-4 text-sm leading-8 text-white/65 lg:text-base">
                      {project.description}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/12 bg-white/5 px-4 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-white/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/contact"
                      className="group/link relative z-20 mt-8 inline-flex w-fit items-center gap-3 rounded-full border border-primary/30 bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-[0_0_28px_hsl(var(--primary)/0.28)]"
                    >
                      <span>Start this project</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                    </Link>
                  </div>

                  <div className="relative order-first h-64 overflow-hidden bg-black md:order-none md:h-[420px] lg:h-[480px]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="polish-vignette absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <div className="black-band" aria-hidden="true" />

      <section id="how-we-do-it" data-lp-section="process" className="container scroll-mt-28 py-16 sm:py-24 font-sans">
        <div className="mb-16 space-y-5 text-center">
          <span className="eyebrow">How we do it</span>
          <h2 className="display-title mx-auto max-w-4xl text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
            We start with your work. Then we <span className="accent-word">build.</span>
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <article
              key={step.label}
              className="flex min-h-[16rem] flex-col rounded-[2rem] border border-white/8 bg-white/[0.03] p-7 sm:p-8"
            >
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">
                {step.label}
              </p>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-2xl">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-white/50">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="black-band" aria-hidden="true" />

      <section data-lp-section="think" className="container py-16 sm:py-24">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,0.95fr)_minmax(320px,1.05fr)]">
          <article className="panel-surface rounded-[2rem] p-8 sm:p-10">
            <span className="eyebrow">How we think about it</span>
            <blockquote className="display-title mt-6 max-w-xl text-[clamp(1.7rem,3.4vw,2.75rem)] font-semibold leading-[1.2] tracking-tight text-foreground text-balance">
              AI is not a magic wand. It&apos;s a <span className="accent-word">tool.</span> The work is putting it in the right place.
            </blockquote>
            <p className="mt-6 max-w-xl text-sm leading-8 text-muted-foreground sm:text-base">
              Most of the value isn't in the AI itself. It's in understanding the business well enough to know exactly where AI should sit, what it should do, and what the team should keep doing. That's the part we focus on.
            </p>
          </article>

          <div className="grid gap-5">
            {principles.map((principle) => (
              <article key={principle} className="panel-surface rounded-[1.8rem] p-7">
                <p className="text-lg font-medium leading-8 text-foreground">
                  {principle}
                </p>
              </article>
            ))}

            <article className="hazard-stripe rounded-[1.8rem] px-6 py-6 shadow-[0_18px_50px_hsl(var(--primary)/0.16)]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em]">
                    Ready to eliminate bottlenecks?
                  </p>
                  <p className="mt-2 text-sm leading-7 text-primary-foreground/80 sm:text-base">
                    Book a free operational audit to see exactly where automated
                    workflows can cut costs in your business.
                  </p>
                </div>
                <Button asChild variant="secondary" className="relative z-20 shrink-0">
                  <Link to="/contact">Get My Free Audit</Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Home;
