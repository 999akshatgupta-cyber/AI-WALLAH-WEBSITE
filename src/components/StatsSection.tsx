import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Stat = {
  index: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
};

const STATS: Stat[] = [
  {
    index: "01",
    value: 50,
    suffix: "+",
    label: "Businesses Consulted",
    detail: "Offline discovery across mid-market operators",
  },
  {
    index: "02",
    value: 15,
    suffix: "+",
    label: "Projects Delivered",
    detail: "Across 7 sectors",
  },
  {
    index: "03",
    value: 37,
    suffix: "%",
    label: "Cost Saved",
    detail: "Average ops cost reduction on delivered builds",
  },
  {
    index: "04",
    value: 60,
    suffix: "%",
    label: "Time Saved",
    detail: "On repetitive manual work",
  },
];

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

const AnimatedStatCard = ({
  index,
  value,
  suffix = "",
  label,
  detail,
  active,
}: Stat & { active: boolean }) => {
  // Start at the final value so crawlers / prerender see real numbers, not 0.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!active) return;

    setDisplay(0);
    let frame = 0;
    const duration = 1500;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(easeOutCubic(progress) * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <article className="group relative h-full w-[78vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0a0a0c] px-7 py-8 transition-all duration-300 hover:border-primary/55 sm:w-[280px] sm:max-w-none">
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 top-3 text-[4.5rem] font-semibold leading-none tracking-tight text-white/[0.04] select-none"
      >
        {index}
      </span>

      <div className="relative space-y-4">
        <p className="text-[clamp(2.4rem,4vw,3.2rem)] font-semibold leading-none tracking-tight text-foreground tabular-nums">
          {display}
          {suffix}
        </p>
        <div className="space-y-2">
          <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-lg">{label}</h3>
          <p className="text-sm leading-6 text-muted-foreground">{detail}</p>
        </div>
      </div>
    </article>
  );
};

const StatsSection = ({ className }: { className?: string }) => {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={cn("py-20 sm:py-28 font-sans", className)}>
      <div className="container">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <span className="eyebrow">Proof in the work</span>
            <h2 className="max-w-xl text-[clamp(1.75rem,4vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-foreground">
              What the builds deliver.
            </h2>
          </div>
          <Button asChild size="lg" variant="outline" className="w-fit border-white/15 bg-white/[0.03]">
            <Link to="/projects" className="inline-flex items-center gap-2">
              View projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-24" />
        <div className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-3 sm:gap-5 sm:px-6 lg:px-8">
          {STATS.map((stat) => (
            <AnimatedStatCard key={stat.index} {...stat} active={active} />
          ))}
          <div aria-hidden className="w-2 shrink-0 sm:w-4" />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
