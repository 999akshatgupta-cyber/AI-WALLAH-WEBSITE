import { useEffect, useState, useRef } from "react";
import { ArrowRight, AudioWaveform, Bot, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

const INTRO_DURATION_MS = 5500;
const INTRO_EXIT_MS = 700;
const ENABLE_MOBILE_CONTAIN_MODE = true; // Set to false to revert to 'cover' zooming on mobile

const getIntroWindow = () => window as Window & { __aiwallahIntroSeen?: boolean };

const shouldSkipIntro = () => {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  if (getIntroWindow().__aiwallahIntroSeen) return true;
  if (new URLSearchParams(window.location.search).has("skipIntro")) return true;
  // Skip splash during prerender / headless crawls so static HTML keeps the real H1
  if (navigator.webdriver) return true;
  return /HeadlessChrome|Puppeteer|Prerender/i.test(navigator.userAgent);
};

const heroMetrics = [
  { label: "Focus", value: "Operational friction & custom workflows" },
  { label: "Outcome", value: "Lower costs, higher margins" },
  { label: "Approach", value: "First principles, not hype" },
];

const heroPanels = [
  {
    icon: Workflow,
    title: "Intelligent Automation",
    description: "We connect your existing tools and automate the manual handoffs that slow your team down.",
    exampleLabel: "Built for a CA firm",
    example:
      "Client documents, recurring filings and internal reporting now move through the workflow on their own — no one re-enters the same data twice.",
    image: "/builds/automation.png",
  },
  {
    icon: AudioWaveform,
    title: "Data & Insights",
    description: "We turn raw, messy business data into decisions your team can act on the same day.",
    exampleLabel: "Built for a coaching institute",
    example:
      "Every student's mock test is broken down by topic, concept and difficulty automatically — so teachers know exactly what to fix, not just the score.",
    image: "/builds/data-insights.png",
    imagePosition: "object-top",
  },
  {
    icon: Bot,
    title: "Customer Interaction",
    description: "Voice and text agents that handle frontline questions instantly, 24/7, in your brand's tone.",
    exampleLabel: "Built for a customer support team",
    example:
      "An agent trained on the business's own documents, FAQs and past chats answers repeat queries — the team only steps in when it actually matters.",
    image: "/builds/customer-interaction.png",
  },
];

const FRAME_COUNT = 80;
const currentFramePath = (index: number) => `/sequence/frame_${index.toString().padStart(3, '0')}.jpg`;

const Hero = () => {
  const [introPhase, setIntroPhase] = useState<"enter" | "exit" | "done">(
    typeof window !== "undefined" && shouldSkipIntro() ? "done" : "enter",
  );
  const [isIntroActive, setIsIntroActive] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const scrollTracker = useRef({ targetFrame: 0, currentFrame: 0 });
  const lastDrawnFrameRef = useRef<number>(-1);

  // Remove static HTML boot cover once React owns the intro
  useEffect(() => {
    document.getElementById("boot-intro")?.remove();
  }, []);

  // Intro Sequence Logic
  useEffect(() => {
    if (introPhase !== "enter") {
      setIsIntroActive(false);
      return;
    }

    getIntroWindow().__aiwallahIntroSeen = true;

    const frame = window.requestAnimationFrame(() => {
      setIsIntroActive(true);
    });

    const exitTimer = window.setTimeout(() => {
      setIntroPhase("exit");
    }, INTRO_DURATION_MS - INTRO_EXIT_MS);

    const doneTimer = window.setTimeout(() => {
      setIntroPhase("done");
    }, INTRO_DURATION_MS);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [introPhase]);

  // Preload Images
  useEffect(() => {
    const images: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = currentFramePath(i);
      img.onload = () => {
        loadedCount++;
        // Draw the first frame once loaded
        if (i === 0 && canvasRef.current) {
          drawFrame(0, images);
        }
      };
      images.push(img);
    }
    imagesRef.current = images;
  }, []);

  // Resize Canvas Logic
  const handleResize = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;

    // Use parent container dimensions instead of window.innerHeight to avoid mobile scroll jank
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;

    // Handle high-dpi displays
    const dpr = window.devicePixelRatio || 1;
    const containerWidth = Math.round(rect.width);
    const containerHeight = Math.round(rect.height);

    // Only set width/height if changed to prevent unnecessary canvas buffer destruction
    if (canvas.width !== containerWidth * dpr || canvas.height !== containerHeight * dpr) {
      canvas.width = containerWidth * dpr;
      canvas.height = containerHeight * dpr;
      canvas.style.width = `${containerWidth}px`;
      canvas.style.height = `${containerHeight}px`;
    }

    // Redraw current frame
    drawFrame(Math.round(scrollTracker.current.currentFrame), imagesRef.current, true);
  };

  // Frame Drawing Logic with High-DPI support and "Cover" sizing
  const drawFrame = (frameIndex: number, images: HTMLImageElement[], forceContextReset = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Skip redundant drawing if frame hasn't changed unless forced (like on resize)
    if (!forceContextReset && lastDrawnFrameRef.current === frameIndex) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    // Ensure we don't go out of bounds
    const safeIndex = Math.min(Math.max(frameIndex, 0), FRAME_COUNT - 1);
    const img = images[safeIndex];

    if (!img || !img.complete || img.naturalHeight === 0) return; // Image not ready yet

    const dpr = window.devicePixelRatio || 1;
    // Use canvas element's CSS pixels (which match the stable sticky container)
    const renderBoxWidth = canvas.clientWidth;
    const renderBoxHeight = canvas.clientHeight;

    // Reset transform before clearing and drawing
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    // Since alpha: false, filling with black is sometimes faster, but clearRect works too
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Scale drawing context to match DPR
    ctx.scale(dpr, dpr);

    // Calculate "cover" vs "contain" math
    const imgAspect = img.width / img.height;
    const canvasAspect = renderBoxWidth / renderBoxHeight;

    let renderWidth, renderHeight, x, y;

    // Determine if we should use contain mode (canvas is taller than wide, usually meaning mobile portrait)
    const isPortrait = canvasAspect < 1;
    const useContain = ENABLE_MOBILE_CONTAIN_MODE && isPortrait;

    if (useContain) {
      if (canvasAspect > imgAspect) {
        // "Contain" math when canvas is wider (rare if we already checked isPortrait, but good for safety)
        renderHeight = renderBoxHeight;
        renderWidth = renderBoxHeight * imgAspect;
        x = (renderBoxWidth - renderWidth) / 2;
        y = 0;
      } else {
        // "Contain" math when canvas is taller
        renderWidth = renderBoxWidth;
        renderHeight = renderBoxWidth / imgAspect;
        x = 0;
        y = (renderBoxHeight - renderHeight) / 2;
      }
    } else {
      if (canvasAspect > imgAspect) {
        // "Cover" math: Canvas is wider than the image (crop top/bottom)
        renderWidth = renderBoxWidth;
        renderHeight = renderBoxWidth / imgAspect;
        x = 0;
        y = (renderBoxHeight - renderHeight) / 2;
      } else {
        // "Cover" math: Canvas is taller than the image (crop left/right)
        renderWidth = renderBoxHeight * imgAspect;
        renderHeight = renderBoxHeight;
        x = (renderBoxWidth - renderWidth) / 2;
        y = 0;
      }
    }

    ctx.drawImage(img, x, y, renderWidth, renderHeight);
    lastDrawnFrameRef.current = frameIndex;
  };

  // Scroll Scrubbing & Animation Loop
  useEffect(() => {
    let rafId: number;

    const renderLoop = () => {
      // Linearly interpolate towards target frame for smoothness
      scrollTracker.current.currentFrame += (scrollTracker.current.targetFrame - scrollTracker.current.currentFrame) * 0.1;

      // Only draw if we actually moved or if we need to force a redraw
      const frameToDraw = Math.round(scrollTracker.current.currentFrame);
      drawFrame(frameToDraw, imagesRef.current);

      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    const handleScroll = () => {
      if (!containerRef.current) return;

      const container = containerRef.current;
      const scrollY = window.scrollY;

      // Calculate accurate absolute top mathematically
      const rect = container.getBoundingClientRect();
      const containerTop = rect.top + scrollY;

      const containerHeight = container.offsetHeight;
      const windowHeight = window.innerHeight;

      // Calculate progress (0 to 1) based on sticky container scroll
      let progress = 0;
      if (containerHeight > windowHeight) {
        progress = (scrollY - containerTop) / (containerHeight - windowHeight);
      }
      progress = Math.max(0, Math.min(1, progress));

      // Calculate target frame
      scrollTracker.current.targetFrame = progress * (FRAME_COUNT - 1);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    // Trigger initial calculations
    handleScroll();
    handleResize();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Intro Overlay */}
      {introPhase !== "done" && (
        <section
          className={`fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-black transition-all duration-700 ${introPhase === "exit" ? "scale-[1.02] opacity-0" : "scale-100 opacity-100"
            }`}
        >
          {/* Background Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
            src="/hello animation.mp4"
          />
          {/* Dark overlay so text is readable over the video */}
          <div className="absolute inset-0 bg-black/40" />
          <div className="relative z-10 px-6 text-center">
            <p
              className={`text-[clamp(3.5rem,10vw,7.5rem)] font-medium leading-[1.1] tracking-tight text-white transition-all duration-1000 ease-out ${isIntroActive ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"
                }`}
            >
              Hello
            </p>
            <p
              className={`mt-4 text-[clamp(1.2rem,3vw,2.5rem)] font-normal tracking-tight text-white/90 transition-all delay-200 duration-1000 ease-out ${isIntroActive ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                }`}
            >
              welcome to AI WALLAH
            </p>
          </div>
        </section>
      )}

      {/* Top Hook Section: full-bleed still, type on a local veil */}
      <section data-lp-section="hook" className="relative -mt-28 h-[100dvh] overflow-hidden bg-black sm:-mt-32">
        <div data-lp-part="still" className="absolute inset-0 z-0" aria-hidden="true">
          <img
            src="/hero/hero-background-portrait.jpg?v=3"
            alt=""
            width={941}
            height={1672}
            fetchPriority="high"
            decoding="async"
            className="lp-hero-still absolute inset-0 h-full w-full object-cover object-[42%_center] lg:hidden"
          />
          <img
            src="/hero/hero-background.jpg"
            alt=""
            width={1536}
            height={1024}
            decoding="async"
            className="lp-hero-still absolute inset-0 hidden h-full w-full object-cover object-center lg:block"
          />
          <div className="absolute inset-0 bg-black" style={{ opacity: "var(--lp-overlay)" }} />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 60% at 50% 45%, rgb(0 0 0 / var(--lp-radial)) 0%, transparent 72%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 h-32"
            style={{ background: "linear-gradient(to bottom, rgb(0 0 0 / var(--lp-edge-top)), transparent)" }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28"
            style={{ background: "linear-gradient(to top, rgb(0 0 0 / var(--lp-edge-bottom)), transparent)" }}
          />
        </div>

        <div className="container relative z-20 flex h-full flex-col items-center justify-center px-4 pt-24 pb-8 text-center sm:pt-28">
          <div className="relative flex w-full max-w-4xl flex-col items-center">
            <div
              aria-hidden="true"
              className="lp-copy-veil pointer-events-none absolute -inset-x-6 -inset-y-8 rounded-[3rem] sm:-inset-x-20 sm:-inset-y-12"
            />

            <div className="relative animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out" style={{ animationDelay: "100ms" }}>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-black/35 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-primary backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                AI for Indian SMEs
              </span>
            </div>

            <h1
              data-lp-part="headline"
              className="lp-hero-copy relative mt-7 text-[clamp(2.8rem,7vw,5.4rem)] font-extrabold leading-[0.96] tracking-tight text-white animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out"
              style={{ animationDelay: "250ms" }}
            >
              Automate more.
              <br />
              Grow <span className="text-primary">faster.</span>
            </h1>

            <p
              data-lp-part="subhead"
              className="lp-hero-copy relative mt-6 max-w-[34rem] text-[clamp(1rem,1.7vw,1.2rem)] font-medium leading-relaxed text-white text-pretty animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out"
              style={{ animationDelay: "400ms" }}
            >
              Custom AI systems that handle repetitive work, so your team can focus on what truly matters.
            </p>
          </div>

          <div
            data-lp-part="actions"
            className="relative mt-10 flex w-full max-w-xl flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out"
            style={{ animationDelay: "550ms" }}
          >
            <Button asChild size="lg" className="group h-auto w-full py-3.5 sm:h-14 sm:w-auto sm:py-0">
              <Link to="/contact" className="flex items-center justify-center text-center whitespace-normal">
                HOW IT WORKS / BOOK A FREE AUDIT
                <ArrowRight className="ml-2 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="h-12 w-full border-white/35 bg-black/30 text-white hover:bg-white/10 hover:text-white sm:h-14 sm:w-auto">
              <Link to="/about">HOW WE WORK</Link>
            </Button>
          </div>

          <p data-lp-part="risk" className="lp-hero-copy relative mt-8 max-w-lg text-[0.78rem] leading-relaxed text-white/85 animate-in fade-in duration-700 ease-out" style={{ animationDelay: "700ms" }}>
            If we can&apos;t save you time or money, we won&apos;t pitch you a build.
          </p>
        </div>
      </section>

      <div className="black-band" aria-hidden="true" />

      {/* Main Hero that scrubs canvas on scroll */}
      <div data-lp-section="canvas" ref={containerRef} className="relative h-[250vh] bg-black">
        {/* Sticky Container */}
        <div className="sticky top-0 flex h-[100svh] w-full items-end overflow-hidden bg-black">
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 z-[5] polish-y"
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[32%] bg-gradient-to-b from-black via-black/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[38%] bg-gradient-to-t from-black via-black/85 to-transparent" />

          {/* Compact Bottom Dock — frosted glass bar with key info */}
          <div className="hero-dock relative z-[7] w-full pb-8 pt-6 px-4 sm:px-8">
            <div className="container">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                {/* Left: Tagline */}
                <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3 shrink-0">
                  <p className="text-[0.65rem] sm:text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary text-center">
                    Built on First Principles
                  </p>
                  <span className="hidden lg:inline text-white/20">—</span>
                  <h2 className="hidden lg:block text-lg font-semibold tracking-[-0.03em] text-white">
                    Not Hype.
                  </h2>
                </div>

                {/* Right: Metric Pills */}
                <div className="flex w-full lg:w-auto overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-1 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 gap-2 sm:gap-3">
                  {heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="hero-dock-pill flex-none w-[85%] sm:w-auto snap-center flex items-center rounded-xl sm:rounded-full px-4 py-3 sm:px-4 sm:py-2 backdrop-blur-xl bg-white/[0.06] border border-white/10 hover:bg-white/[0.12] transition-colors cursor-default"
                    >
                      <span className="text-[0.55rem] sm:text-[0.6rem] font-bold uppercase tracking-[0.18em] text-primary shrink-0 mr-2 sm:mr-3">
                        {metric.label}:
                      </span>
                      <span className="text-xs sm:text-sm text-white/90 font-medium truncate sm:whitespace-normal">{metric.value}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="black-band" aria-hidden="true" />

      {/* Scene: three things + cinematic still as one unit */}
      <section data-lp-section="three" className="relative bg-black lg:py-28">
        <div className="relative min-h-[100dvh] overflow-hidden bg-black lg:min-h-0 lg:overflow-visible">
          <img
            src="/hero/second-hero-portrait.jpg"
            alt=""
            width={682}
            height={1024}
            decoding="async"
            className="lp-second-still absolute inset-0 h-full w-full object-cover object-[center_42%] lg:hidden"
          />
          <div className="absolute inset-0 bg-black lg:hidden" style={{ opacity: "var(--lp-second-overlay)" }} />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black to-transparent lg:hidden" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black to-transparent lg:hidden" />

          <div className="container relative z-10 pt-16 lg:pt-0">
            <div className="mb-10 flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">
                  What we build
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                  Three things, mostly.
                </h2>
                <ol className="mt-6 flex flex-wrap gap-2">
                  {heroPanels.map((panel, index) => (
                    <li key={panel.title}>
                      <a
                        href={`#build-${index + 1}`}
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-primary/40 hover:text-primary"
                      >
                        <span className="text-primary">{index + 1}</span>
                        {panel.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-2 hidden self-start rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.18em] text-primary lg:block">
                workflow-first
              </div>
            </div>
          </div>

          <div className="relative mx-auto hidden max-w-6xl px-6 lg:block">
            <div className="relative overflow-hidden bg-black lg:aspect-[1536/1024]">
              <img
                src="/hero/second-hero.jpg?v=4"
                alt=""
                width={1536}
                height={1024}
                decoding="async"
                className="lp-second-still h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-black" style={{ opacity: "var(--lp-second-overlay)" }} />
            </div>
          </div>
        </div>

        <div className="relative mx-auto max-w-6xl px-0 sm:px-6">
          <div className="divide-y divide-white/10 px-4 sm:px-0">
            {heroPanels.map((panel, index) => (
              <article
                id={`build-${index + 1}`}
                key={panel.title}
                className="grid scroll-mt-28 items-center gap-8 py-12 md:grid-cols-2 md:gap-14 md:py-16"
              >
                <div className={index % 2 === 1 ? "md:order-2" : undefined}>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-4 flex items-center gap-3 text-2xl font-semibold tracking-[-0.03em] text-white">
                    <panel.icon className="h-5 w-5 shrink-0 text-primary" />
                    {panel.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/60 text-pretty">{panel.description}</p>
                  <p className="mt-5 text-sm leading-7 text-white/80 text-pretty">{panel.example}</p>
                </div>

                <div>
                  <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-primary">
                    {panel.exampleLabel}
                  </p>
                  <div className="relative aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={panel.image}
                      alt={panel.example}
                      loading="lazy"
                      className={`h-full w-full object-cover polish-vignette ${panel.imagePosition ?? "object-center"}`}
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
