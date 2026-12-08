import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/PageHero";
import Seo from "@/components/Seo";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { pageSeo } from "@/lib/seo";

const AiForSupport = () => {
  const seo = pageSeo.support;

  return (
    <SiteLayout>
      <Seo
        {...seo}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: seo.title,
          description: seo.description,
          url: `https://automation.aiwallah.in${seo.path}`,
          isPartOf: { "@id": "https://automation.aiwallah.in/#website" },
          about: {
            "@type": "Thing",
            name: "AI customer support agents",
          },
        }}
      />

      <PageHero
        eyebrow="For customer support teams"
        title={
          <>
            <span className="block">Answer the same</span>
            <span className="block">
              questions <span className="accent-word">once.</span>
            </span>
          </>
        }
        description="AI WALLAH builds support agents trained on your own documents, FAQs, and past chats — so customers get accurate replies 24/7 and your team only steps in when it actually matters."
        metrics={[
          { label: "Best fit", value: "Teams buried in repeat WhatsApp / email queries" },
          { label: "What changes", value: "First-line answers handled by a RAG agent" },
          { label: "How we start", value: "Train on your docs — your tone, your policies" },
        ]}
      />

      <section className="container pb-20 sm:pb-28">
        <article className="mx-auto max-w-3xl space-y-6 text-sm leading-8 text-muted-foreground sm:text-base">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What is an AI customer support agent?
          </h2>
          <p>
            An AI customer support agent is a system that answers frontline questions using your
            business knowledge — policies, FAQs, product docs, and past conversations — instead of
            inventing answers. AI WALLAH builds these as RAG-based agents: retrieval from your own
            material first, then a reply in your brand’s tone. Humans stay in the loop for edge cases
            and escalations.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Where support teams lose the day
          </h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>The same five questions arriving on WhatsApp, email, and phone every hour</li>
            <li>New hires taking weeks to learn the same FAQ set</li>
            <li>After-hours customers waiting until morning for basic answers</li>
            <li>Good agents burned out on robot work instead of hard tickets</li>
          </ul>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What we actually build
          </h2>
          <p>
            One shipped pattern: a customer query agent that pulls answers from the business’s own
            documents, FAQs, and past chats. Repeat questions get handled instantly. The team steps
            in when the case needs judgment, empathy, or an exception. We integrate into the channels
            you already use — we do not force a new support stack unless you ask for it.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Is this right for your team?
          </h2>
          <p>
            Good fit if a large share of tickets are repetitive and answerable from existing docs.
            Weak fit if every ticket is unique negotiation or high-risk advice with no written source
            of truth. A free audit shows the repeat-question load and whether an agent will actually
            cut volume — before you buy a build.
          </p>
        </article>

        <div className="mx-auto mt-12 flex max-w-3xl flex-col gap-4 sm:flex-row">
          <Button asChild size="lg">
            <Link to="/contact" className="inline-flex items-center gap-2">
              Book a free audit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/projects">See related projects</Link>
          </Button>
        </div>
      </section>
    </SiteLayout>
  );
};

export default AiForSupport;
