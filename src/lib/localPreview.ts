export const LOCAL_PREVIEW_STORAGE_KEY = "aiwallah-local-preview";

export const PREVIEW_SECTIONS = [
  { id: "hook", label: "First hero" },
  { id: "canvas", label: "Scroll canvas" },
  { id: "three", label: "Three things" },
  { id: "core", label: "Core problem" },
  { id: "stats", label: "Stats" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "think", label: "How we think" },
] as const;

export type PreviewSectionId = (typeof PREVIEW_SECTIONS)[number]["id"];

export const PREVIEW_PARTS = [
  { id: "still", label: "Sunset photo" },
  { id: "headline", label: "Headline" },
  { id: "subhead", label: "Subhead" },
  { id: "actions", label: "Buttons" },
  { id: "risk", label: "Risk line" },
] as const;

export type PreviewPartId = (typeof PREVIEW_PARTS)[number]["id"];

export type PreviewSectionState = {
  opacity: number;
  hidden: boolean;
};

export type LocalPreviewState = {
  imgBrightness: number;
  imgContrast: number;
  imgOpacity: number;
  overlay: number;
  radial: number;
  veil: number;
  veilBlur: number;
  textOpacity: number;
  textShadow: number;
  edgeTop: number;
  edgeBottom: number;
  secondImgBrightness: number;
  secondImgOpacity: number;
  secondOverlay: number;
  sections: Record<PreviewSectionId, PreviewSectionState>;
  parts: Record<PreviewPartId, PreviewSectionState>;
};

const sectionDefaults = PREVIEW_SECTIONS.reduce(
  (acc, section) => {
    acc[section.id] = { opacity: 1, hidden: false };
    return acc;
  },
  {} as Record<PreviewSectionId, PreviewSectionState>,
);

const partDefaults = PREVIEW_PARTS.reduce(
  (acc, part) => {
    acc[part.id] = { opacity: 1, hidden: false };
    return acc;
  },
  {} as Record<PreviewPartId, PreviewSectionState>,
);

export const LOCAL_PREVIEW_DEFAULTS: LocalPreviewState = {
  imgBrightness: 1.08,
  imgContrast: 1,
  imgOpacity: 0.9,
  overlay: 0.06,
  radial: 0.72,
  veil: 0.16,
  veilBlur: 50,
  textOpacity: 1,
  textShadow: 0.53,
  edgeTop: 0.16,
  edgeBottom: 0.4,
  secondImgBrightness: 1.01,
  secondImgOpacity: 1,
  secondOverlay: 0,
  sections: sectionDefaults,
  parts: partDefaults,
};

export const LOCAL_PREVIEW_PRESETS: Record<string, Partial<LocalPreviewState>> = {
  Current: {},
  "Bright still": {
    imgBrightness: 1.08,
    overlay: 0,
    radial: 0,
    veil: 0.18,
    textShadow: 0.55,
  },
  GrowthX: {
    imgBrightness: 0.62,
    imgContrast: 1.08,
    overlay: 0.3,
    radial: 0.5,
    veil: 0,
    textShadow: 0.2,
  },
  "Text punch": {
    imgBrightness: 0.72,
    overlay: 0.38,
    radial: 0.42,
    veil: 0.55,
    textShadow: 0.9,
  },
};

export const isLocalPreviewHost = () => {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host.endsWith(".local") || /^192\.168\./.test(host) || /^10\./.test(host);
};

export const applyLocalPreview = (state: LocalPreviewState) => {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const set = (name: string, value: number) => root.style.setProperty(name, String(value));

  set("--lp-img-brightness", state.imgBrightness);
  set("--lp-img-contrast", state.imgContrast);
  set("--lp-img-opacity", state.imgOpacity);
  set("--lp-overlay", state.overlay);
  set("--lp-radial", state.radial);
  set("--lp-veil", state.veil);
  set("--lp-veil-blur", state.veilBlur);
  set("--lp-text-opacity", state.textOpacity);
  set("--lp-text-shadow", state.textShadow);
  set("--lp-edge-top", state.edgeTop);
  set("--lp-edge-bottom", state.edgeBottom);
  set("--lp-second-img-brightness", state.secondImgBrightness);
  set("--lp-second-img-opacity", state.secondImgOpacity);
  set("--lp-second-overlay", state.secondOverlay);

  for (const section of PREVIEW_SECTIONS) {
    const next = state.sections[section.id];
    set(`--lp-sec-${section.id}`, next.hidden ? 0 : next.opacity);
    root.setAttribute(`data-lp-hide-${section.id}`, next.hidden ? "1" : "0");
  }

  for (const part of PREVIEW_PARTS) {
    const next = state.parts?.[part.id] ?? { opacity: 1, hidden: false };
    set(`--lp-part-${part.id}`, next.hidden ? 0 : next.opacity);
    root.setAttribute(`data-lp-hide-part-${part.id}`, next.hidden ? "1" : "0");
  }
};

export const loadLocalPreview = (): LocalPreviewState => {
  if (typeof window === "undefined") return LOCAL_PREVIEW_DEFAULTS;
  try {
    const raw = window.localStorage.getItem(LOCAL_PREVIEW_STORAGE_KEY);
    if (!raw) return LOCAL_PREVIEW_DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<LocalPreviewState>;
    return {
      ...LOCAL_PREVIEW_DEFAULTS,
      ...parsed,
      sections: {
        ...LOCAL_PREVIEW_DEFAULTS.sections,
        ...parsed.sections,
      },
      parts: {
        ...LOCAL_PREVIEW_DEFAULTS.parts,
        ...parsed.parts,
      },
    };
  } catch {
    return LOCAL_PREVIEW_DEFAULTS;
  }
};

export const saveLocalPreview = (state: LocalPreviewState) => {
  window.localStorage.setItem(LOCAL_PREVIEW_STORAGE_KEY, JSON.stringify(state));
};
