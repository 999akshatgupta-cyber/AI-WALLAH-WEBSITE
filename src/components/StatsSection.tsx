import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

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
    label: "Businesses consulted",
    detail: "Offline discovery across mid-market operators",
  },
  {
    index: "02",
    value: 15,
    suffix: "+",
    label: "Projects delivered",
    detail: "Across 7 sectors",
  },
  {
    index: "03",
    value: 37,
    suffix: "%",
    label: "Cost saved",
    detail: "Average ops cost reduction on delivered builds",
  },
  {
    index: "04",
    value: 60,
    suffix: "%",
    label: "Time saved",
    detail: "On repetitive manual work",
  },
];

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -11 * t));

const RollingNumber = ({
  value,
  suffix = "",
  active,
  delay,
}: {
  value: number;
  suffix?: string;
  active: boolean;
  delay: number;
}) => {
  const [display, setDisplay] = useState(value);
  const [progress, setProgress] = useState(1);
  const [landed, setLanded] = useState(true);

  useEffect(() => {
    if (!active) return;
    if (prefersReducedMotion()) {
      setDisplay(value);
      setProgress(1);
      setLanded(true);
      return;
    }

    let frame = 0;
    let start = 0;
    let lastEmit = 0;
    const duration = 2400;

    const wait = window.setTimeout(() => {
      setDisplay(0);
      setProgress(0);
      setLanded(false);
      start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        if (now - lastEmit >= 32 || t === 1) {
          lastEmit = now;
          setDisplay(Math.round(easeOutExpo(t) * value));
          setProgress(t);
        }
        if (t < 1) {
          frame = requestAnimationFrame(tick);
        } else {
          setLanded(true);
        }
      };

      frame = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(wait);
      cancelAnimationFrame(frame);
    };
  }, [active, delay, value]);

  return (
    <div className="relative">
      <p
        aria-hidden
        className={cn(
          "text-[clamp(3rem,5vw,4.25rem)] font-semibold leading-none tracking-tight tabular-nums transition-colors duration-500",
          landed ? "text-primary" : "text-white",
        )}
      >
        {display}
        {suffix}
      </p>
      <span className="sr-only">
        {value}
        {suffix}
      </span>
      <div className="mt-6 h-px w-full bg-white/10">
        <div
          className="h-full bg-primary transition-[width] duration-75"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
};

const AnimatedStatCard = ({
  index,
  value,
  suffix = "",
  label,
  detail,
  active,
  delay,
}: Stat & { active: boolean; delay: number }) => {
  return (
    <article className="group relative flex min-h-[16.5rem] flex-col overflow-hidden rounded-[2rem] border border-white/8 bg-white/[0.03] p-7 transition-colors duration-500 hover:border-primary/40 sm:p-8">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">{index}</p>

      <div className="relative mt-6">
        <RollingNumber value={value} suffix={suffix} active={active} delay={delay} />
      </div>

      <h3 className="relative mt-6 text-lg font-semibold tracking-tight text-white">{label}</h3>
      <p className="relative mt-2 text-sm leading-6 text-white/50">{detail}</p>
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
      { threshold: 0.3 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={cn("py-16 font-sans sm:py-24", className)}>
      <div className="container">
        <div className="mb-14 space-y-5 text-center">
          <span className="eyebrow">Proof in the work</span>
          <h2 className="display-title mx-auto max-w-4xl text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-foreground text-balance">
            What the builds <span className="accent-word">deliver.</span>
          </h2>
          <Link
            to="/projects"
            className="relative z-20 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
          >
            View projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <AnimatedStatCard key={stat.index} {...stat} active={active} delay={i * 160} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
