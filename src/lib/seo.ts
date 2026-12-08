export const SITE_URL = "https://automation.aiwallah.in";
export const SITE_NAME = "AI WALLAH Automation";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/brand%20logo2.png`;

export type PageSeo = {
  title: string;
  description: string;
  path: string;
  ogType?: string;
};

export const pageSeo = {
  home: {
    path: "/",
    title: "AI WALLAH Automation | Automate Repetitive Work for Indian SMEs",
    description:
      "Custom AI systems that handle repetitive work, so your team can focus on what truly matters. Built for Indian SMEs.",
  },
  about: {
    path: "/about",
    title: "About AI WALLAH | AI Consulting for Indian SMEs",
    description:
      "AI WALLAH is an AI consulting agency for Indian SMEs. We map your daily workflow, then build and integrate custom AI systems that save time and money — not generic templates.",
  },
  projects: {
    path: "/projects",
    title: "Projects | Real AI Systems Built by AI WALLAH",
    description:
      "See real AI WALLAH builds: JEE mock-test analytics, RAG customer agents, CA firm workflows, surveillance AI, and more — systems shipped for actual businesses.",
  },
  resume: {
    path: "/resume",
    title: "Founder | Akshat Gupta — AI WALLAH",
    description:
      "Meet Akshat Gupta, founder of AI WALLAH. Building custom AI systems for Indian SMEs after 50+ offline business consultations across coaching, CA, and service firms.",
  },
  contact: {
    path: "/contact",
    title: "Contact AI WALLAH | Book a Free Operational Audit",
    description:
      "Book a free operational audit with AI WALLAH. Tell us how your business runs today — we'll show where AI can cut cost or time, honestly, even if the answer is not yet.",
  },
  solutions: {
    path: "/solutions",
    title: "Solutions | AI WALLAH for CA Firms, Coaching & Support",
    description:
      "Explore AI WALLAH solutions for CA firms, coaching institutes, and customer support teams — custom systems built around how your business already runs.",
  },
  caFirms: {
    path: "/ai-for-ca-firms",
    title: "AI for CA Firms | Automate Filings & Document Workflows",
    description:
      "How AI WALLAH helps CA firms automate client documents, recurring filings, and internal reporting — so your team stops re-entering the same data twice.",
  },
  coaching: {
    path: "/ai-for-coaching-institutes",
    title: "AI for Coaching Institutes | Mock Test Analytics & Insights",
    description:
      "How AI WALLAH helps coaching institutes turn mock test results into topic-level student insights automatically — so teachers know exactly what to fix.",
  },
  support: {
    path: "/ai-for-customer-support",
    title: "AI for Customer Support | RAG Agents Trained on Your Docs",
    description:
      "How AI WALLAH builds customer support agents trained on your documents, FAQs, and past chats — answering repeat questions 24/7 so your team handles only what matters.",
  },
} as const satisfies Record<string, PageSeo>;

export const absoluteUrl = (path: string) => {
  if (!path || path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["AI WALLAH automation", "AI Wallah Automation"],
      parentOrganization: { "@type": "Organization", name: "AI WALLAH", url: "https://aiwallah.in/" },
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo_final.png`,
      },
      description:
        "AI consulting agency that builds custom AI systems for Indian SMEs — workflow-first automation for repetitive operations.",
      email: "akshatg@aiwallah.in",
      telephone: "+91-77375-72066",
      foundingDate: "2024",
      areaServed: {
        "@type": "Country",
        name: "India",
      },
      founder: {
        "@id": `${SITE_URL}/resume#person`,
      },
      sameAs: [
        "https://www.linkedin.com/in/akshat-gupta-006188321/",
        "https://github.com/999akshatgupta-cyber",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: "akshatg@aiwallah.in",
          telephone: "+91-77375-72066",
          areaServed: "IN",
          availableLanguage: ["en", "hi"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: "Custom AI systems for Indian SMEs that automate repetitive work.",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#service`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/logo_final.png`,
      description:
        "Custom AI system design and integration for Indian small and mid-sized businesses — automation, data insights, and customer interaction agents.",
      provider: {
        "@id": `${SITE_URL}/#organization`,
      },
      areaServed: "IN",
      serviceType: [
        "AI consulting",
        "Workflow automation",
        "Custom AI systems",
        "Customer support agents",
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/resume#person`,
      name: "Akshat Gupta",
      url: `${SITE_URL}/resume`,
      jobTitle: "Founder",
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
      email: "akshatg@aiwallah.in",
      sameAs: [
        "https://www.linkedin.com/in/akshat-gupta-006188321/",
        "https://github.com/999akshatgupta-cyber",
      ],
    },
  ],
};
