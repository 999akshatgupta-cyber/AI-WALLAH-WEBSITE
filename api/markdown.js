const HOMEPAGE_MARKDOWN = `# Automate up to 80% of your repetitive work with AI

AI WALLAH builds custom AI systems for Indian SMEs. We map how your business already runs, then automate robot work like data entry, repetitive emails, filings, and handoffs — only where it saves real time or money.

## Who this is for

Indian small and mid-sized businesses, coaching institutes, CA firms, and service teams that are paying humans to do repetitive operations every day.

## What we build

- **Intelligent automation** — connect existing tools (CRM, Sheets, email, portals) so work moves without re-entry.
- **Data and insights** — turn messy operational data into same-day decisions.
- **Customer interaction** — voice and text agents trained on your documents, FAQs, and past chats.

## How we work

1. Discovery — map the real workflow and find where time and money leak.
2. Blueprint — clear proposal with timeline and projected ROI. If we cannot save you time or money, we will not pitch a build.
3. Build — integrate systems into your current infrastructure.
4. Handoff — train the team and optimize the workflows.

## Solutions

- [AI for CA firms](https://automation.aiwallah.in/ai-for-ca-firms) — client documents, recurring filings, internal reporting
- [AI for coaching institutes](https://automation.aiwallah.in/ai-for-coaching-institutes) — mock-test analytics by topic and concept
- [AI for customer support](https://automation.aiwallah.in/ai-for-customer-support) — RAG agents for repeat queries

## Key pages

- [Home](https://automation.aiwallah.in/)
- [About](https://automation.aiwallah.in/about)
- [Projects](https://automation.aiwallah.in/projects)
- [Founder — Akshat Gupta](https://automation.aiwallah.in/resume)
- [Contact / free audit](https://automation.aiwallah.in/contact)
- [Solutions hub](https://automation.aiwallah.in/solutions)

## Contact

- Email: akshatg@aiwallah.in
- Phone: +91 77375 72066
- Based in: NITK Surathkal, Karnataka, India
`;

export default function handler(req, res) {
  res.setHeader("Content-Type", "text/markdown; charset=utf-8");
  res.setHeader("Vary", "Accept");
  res.setHeader("Content-Signal", "ai-train=no, search=yes, ai-input=yes");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate=86400");
  res.status(200).send(HOMEPAGE_MARKDOWN);
}
