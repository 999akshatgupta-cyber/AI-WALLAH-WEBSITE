import { useEffect, useState, useRef } from "react";
import { ArrowRight } from "lucide-react";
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

const heroPanels = [
  {
    shortLabel: "Automation",
    title: "Let the work happen on its own.",
    description:
      "Your team shouldn't repeat the same steps across different tools. We connect what you already use and run the process from start to finish.",
    exampleLabel: "Built for a CA firm",
    example:
      "Documents, filings and reports move through the process on their own — nobody enters the same information twice.",
    image: "/builds/automation.png",
  },
  {
    shortLabel: "Reporting",
    title: "See what needs attention today.",
    description:
      "Instead of spending hours in spreadsheets, you get a simple view of what is happening in the business and what to act on.",
    exampleLabel: "Built for a coaching institute",
    example:
      "Every student's test is broken down by topic and difficulty, so teachers can see where students need help.",
    image: "/builds/data-insights.png",
    imagePosition: "object-top",
  },
  {
    shortLabel: "Customer Support",
    title: "Let AI handle the questions you hear every day.",
    description:
      "We train it on your documents, FAQs and past conversations. Customers get quick answers. Your team only takes the ones that need a person.",
    exampleLabel: "Built for a customer support team",
    example:
      "Common questions get answered straight away. Unusual or important conversations come to your team.",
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
          className={`fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-black transition-all duration-700 ${introPhase === "exit" ? "pointer-events-none scale-[1.02] opacity-0" : "scale-100 opacity-100"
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
        <div data-lp-part="still" className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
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
            className="relative z-30 mt-10 flex w-full max-w-xl flex-col items-center gap-3 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out"
            style={{ animationDelay: "550ms" }}
          >
            <Button asChild size="lg" className="group h-auto w-full py-3.5 sm:h-14 sm:w-auto sm:py-0">
              <Link to="/contact" className="flex items-center justify-center text-center whitespace-normal">
                Book a free audit
                <ArrowRight className="ml-2 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>

            <Button asChild size="lg" variant="outline" className="h-12 w-full border-white/35 bg-black/30 text-white hover:bg-white/10 hover:text-white sm:h-14 sm:w-auto">
              <a
                href="#how-we-do-it"
                onClick={(event) => {
                  event.preventDefault();
                  document.getElementById("how-we-do-it")?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                How it works
              </a>
            </Button>
          </div>

          <p data-lp-part="risk" className="lp-hero-copy relative mt-8 max-w-lg text-[0.78rem] leading-relaxed text-white/85 animate-in fade-in duration-700 ease-out" style={{ animationDelay: "700ms" }}>
            If we can&apos;t save you time or money, we won&apos;t pitch you a build.
          </p>
        </div>
      </section>

      <div className="black-band" aria-hidden="true" />

      <section data-lp-section="three" className="relative bg-black py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-primary">
              What we build
            </p>
            <h2 className="display-title mt-5 max-w-4xl text-[clamp(2rem,4.6vw,3.75rem)] font-semibold leading-[1.12] tracking-tight text-white text-balance">
              We make everyday business work <span className="text-primary">simpler.</span>
            </h2>
            <ol className="mt-5 flex flex-wrap gap-2">
              {heroPanels.map((panel, index) => (
                <li key={panel.shortLabel}>
                  <a
                    href={`#build-${index + 1}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white/70 transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
                    {panel.shortLabel}
                  </a>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
            {heroPanels.map((panel, index) => (
              <article
                id={`build-${index + 1}`}
                key={panel.title}
                className="grid scroll-mt-28 items-center gap-8 py-10 md:grid-cols-2 md:gap-14 md:py-14"
              >
                <div className={index % 2 === 1 ? "md:order-2" : undefined}>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-primary">
                    {String(index + 1).padStart(2, "0")} / {panel.shortLabel}
                  </p>
                  <h3 className="mt-4 max-w-md text-2xl font-semibold tracking-[-0.03em] text-white sm:text-[1.7rem]">
                    {panel.title}
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-white/60 text-pretty">{panel.description}</p>
                </div>

                <div>
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-primary">
                    {panel.exampleLabel}
                  </p>
                  <p className="mt-2 mb-4 max-w-lg text-sm leading-6 text-white/55 text-pretty">{panel.example}</p>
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

      <div className="black-band" aria-hidden="true" />

      {/* Main Hero that scrubs canvas on scroll */}
      <div data-lp-section="canvas" ref={containerRef} className="relative h-[250vh] bg-black">
        {/* Sticky Container */}
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black">
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 z-[5] polish-y"
          />

          <div className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-[32%] bg-gradient-to-b from-black via-black/80 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-[38%] bg-gradient-to-t from-black via-black/85 to-transparent" />
        </div>
      </div>
    </>
  );
};

export default Hero;
