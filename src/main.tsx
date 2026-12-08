import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App.tsx";
import "./index.css";

// The static HTML ships SEO tags for crawlers that don't run JS. Helmet renders its own
// copies, so drop the static ones first: a page must never carry two canonicals.
document
  .querySelectorAll(
    'head link[rel="canonical"]:not([data-rh]), head meta[name="description"]:not([data-rh]), head meta[property^="og:"]:not([data-rh]), head meta[name^="twitter:"]:not([data-rh]), head meta[name="robots"]:not([data-rh])',
  )
  .forEach((el) => el.remove());

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>,
);
