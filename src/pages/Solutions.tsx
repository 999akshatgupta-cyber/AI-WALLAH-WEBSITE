import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import PageHero from "@/components/PageHero";
import Seo from "@/components/Seo";
import SiteLayout from "@/components/SiteLayout";

const solutions = [
  {
    title: "AI for CA firms",
    path: "/ai-for-ca-firms",
    description:
      "Automate client documents, recurring filings, and internal reporting so your team stops re-entering the same data twice.",
  },
  {
    title: "AI for coaching institutes",
    path: "/ai-for-coaching-institutes",
    description:
      "Turn mock-test results into topic-level student insights automatically — so teachers know exactly what to fix.",
  },
  {
    title: "AI for customer support",
    path: "/ai-for-customer-support",
    description:
      "RAG agents trained on your documents and past chats answer repeat questions 24/7 — your team handles only what matters.",
  },
];

const Solutions = () => {
  return (
    <SiteLayout>
      <Seo
        path="/solutions"
        title="Solutions | AI WALLAH for CA Firms, Coaching & Support"
        description="Explore AI WALLAH solutions for CA firms, coaching institutes, and customer support teams — custom systems built around how your business already runs."
      />

      <PageHero
        eyebrow="Solutions"
        title={
          <>
            <span className="block">Built for how</span>
            <span className="block">
              your industry <span className="accent-word">actually works.</span>
            </span>
          </>
        }
        description="Three starting points we see most often with Indian SMEs. Same approach every time: map the workflow, automate the robot work, keep humans on the judgment calls."
      />

      <section className="container pb-24 sm:pb-32">
        <div className="grid gap-5 lg:grid-cols-3">
          {solutions.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="group panel-surface flex flex-col rounded-[1.8rem] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.06]"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground">{item.title}</h2>
              <p className="mt-4 flex-grow text-sm leading-7 text-muted-foreground">{item.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Read more
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
};

export default Solutions;
