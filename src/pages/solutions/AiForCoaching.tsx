import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/PageHero";
import Seo from "@/components/Seo";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { pageSeo } from "@/lib/seo";

const AiForCoaching = () => {
  const seo = pageSeo.coaching;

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
            name: "AI analytics for coaching institutes",
          },
        }}
      />

      <PageHero
        eyebrow="For coaching institutes"
        title={
          <>
            <span className="block">From a score</span>
            <span className="block">
              to a clear <span className="accent-word">fix plan.</span>
            </span>
          </>
        }
        description="AI WALLAH builds mock-test analytics for coaching institutes — every student's mistakes broken down by topic, concept, and difficulty so teachers know exactly what to teach next."
        metrics={[
          { label: "Best fit", value: "JEE / competitive coaching with heavy mock testing" },
          { label: "What changes", value: "Teachers get topic-level insight, not just ranks" },
          { label: "How we start", value: "Use your existing test data — no platform rip-and-replace" },
        ]}
      />

      <section className="container pb-20 sm:pb-28">
        <article className="mx-auto max-w-3xl space-y-6 text-sm leading-8 text-muted-foreground sm:text-base">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What is AI for coaching institutes?
          </h2>
          <p>
            AI for coaching institutes means turning raw mock-test results into teaching decisions.
            Instead of a teacher scanning answer sheets or a single percentage score, the system
            shows which topics a student is weak in, which concepts keep failing, and how hard those
            questions were. AI WALLAH builds that analysis pipeline around how your institute already
            runs tests — not a new LMS you have to migrate into.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            The problem we hear in every coaching room
          </h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>Hundreds of mock scripts, and feedback that stops at “score and rank”</li>
            <li>Teachers guessing what to revise because weakness reports take too long by hand</li>
            <li>Parents asking for a plan the institute cannot produce quickly</li>
            <li>Good students stuck because the same concept gap never gets named</li>
          </ul>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What we actually build
          </h2>
          <p>
            One shipped example: a JEE mock-test performance analyst that breaks every mistake down
            by topic, concept, and difficulty. The institute can tell each student exactly where to
            improve — not just what they scored. The same pattern works for other test-heavy coaching
            businesses where feedback quality is the bottleneck.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Is this right for your institute?
          </h2>
          <p>
            Good fit if you run frequent mocks and your faculty time is wasted assembling insights.
            Weak fit if you only need a pretty dashboard with no teaching action attached. We start
            with a free operational audit: your current test flow, your data, and whether automation
            will actually change classroom outcomes.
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

export default AiForCoaching;
