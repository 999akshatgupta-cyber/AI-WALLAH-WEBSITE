import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/PageHero";
import Seo from "@/components/Seo";
import SiteLayout from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { pageSeo } from "@/lib/seo";

const AiForCaFirms = () => {
  const seo = pageSeo.caFirms;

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
            name: "AI automation for CA firms",
          },
        }}
      />

      <PageHero
        eyebrow="For CA firms"
        title={
          <>
            <span className="block">Stop re-entering</span>
            <span className="block">
              the same client data <span className="accent-word">twice.</span>
            </span>
          </>
        }
        description="AI WALLAH builds workflow automation for chartered accountancy firms — client documents, recurring filings, and internal reporting that move through the system without a human copying fields between tools."
        metrics={[
          { label: "Best fit", value: "CA firms drowning in document handoffs" },
          { label: "What changes", value: "Fewer manual touches per filing cycle" },
          { label: "How we start", value: "Map your real workflow, then automate only the bottlenecks" },
        ]}
      />

      <section className="container pb-20 sm:pb-28">
        <article className="mx-auto max-w-3xl space-y-6 text-sm leading-8 text-muted-foreground sm:text-base">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What is AI for CA firms?
          </h2>
          <p>
            AI for CA firms means putting automation on the repetitive parts of accounting work —
            pulling client documents into the right place, preparing recurring filings, and drafting
            internal reports — while your team keeps judgment calls and client relationships.
            AI WALLAH does not sell a generic accounting bot. We sit with your firm, map the actual
            handoffs, and build a system around tools you already use.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Where the time usually leaks
          </h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>Client files arriving on WhatsApp, email, and shared drives with no single pipeline</li>
            <li>The same data typed into Tally, Sheets, and filing portals by hand</li>
            <li>Recurring GST / compliance steps that look identical every month</li>
            <li>Partners waiting for juniors to assemble status reports</li>
          </ul>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            What we actually build
          </h2>
          <p>
            For CA firms, we typically connect document intake, checklist workflows, and reporting
            so the system carries work end-to-end. One delivered pattern: client documents, recurring
            filings, and internal reporting move through the workflow on their own — nobody re-enters
            the same data twice. Your team reviews exceptions; the robot work stops eating billable hours.
          </p>

          <h2 className="pt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Is this right for your firm?
          </h2>
          <p>
            Good fit if you have a working practice, a real client load, and a team stuck on
            repetitive processing. Weak fit if you only want a chat demo with no workflow change.
            If we cannot see a clear time or cost save, we will say so before you pay for a build.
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

export default AiForCaFirms;
