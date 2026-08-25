import { useEffect, useState } from "react";
import { Check, Copy, RotateCcw, SlidersHorizontal, X } from "lucide-react";

import {
  applyLocalPreview,
  isLocalPreviewHost,
  loadLocalPreview,
  LOCAL_PREVIEW_DEFAULTS,
  LOCAL_PREVIEW_PRESETS,
  type LocalPreviewState,
  type PreviewPartId,
  type PreviewSectionId,
  PREVIEW_PARTS,
  PREVIEW_SECTIONS,
  saveLocalPreview,
} from "@/lib/localPreview";

const SliderRow = ({
  label,
  value,
  min = 0,
  max = 1,
  step = 0.01,
  onChange,
}: {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
}) => (
  <label className="block">
    <span className="mb-1 flex items-center justify-between text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-white/55">
      {label}
      <span className="tabular-nums text-primary">{value.toFixed(2)}</span>
    </span>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-primary"
    />
  </label>
);

const LocalPreviewPanel = () => {
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [state, setState] = useState<LocalPreviewState>(LOCAL_PREVIEW_DEFAULTS);

  useEffect(() => {
    if (!import.meta.env.DEV || !isLocalPreviewHost()) return;
    const stored = loadLocalPreview();
    setState(stored);
    applyLocalPreview(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    applyLocalPreview(state);
    saveLocalPreview(state);
  }, [ready, state]);

  if (!ready) return null;

  const patch = (partial: Partial<LocalPreviewState>) => {
    setState((current) => ({ ...current, ...partial }));
  };

  const patchPart = (id: PreviewPartId, partial: Partial<LocalPreviewState["parts"][PreviewPartId]>) => {
    setState((current) => ({
      ...current,
      parts: {
        ...current.parts,
        [id]: { ...current.parts[id], ...partial },
      },
    }));
  };

  const jumpToHero = () => {
    document.querySelector("[data-lp-section='hook']")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const patchSection = (id: PreviewSectionId, partial: Partial<LocalPreviewState["sections"][PreviewSectionId]>) => {
    setState((current) => ({
      ...current,
      sections: {
        ...current.sections,
        [id]: { ...current.sections[id], ...partial },
      },
    }));
  };

  const applyPreset = (name: string) => {
    const preset = LOCAL_PREVIEW_PRESETS[name] ?? {};
    setState({
      ...LOCAL_PREVIEW_DEFAULTS,
      ...preset,
      sections: LOCAL_PREVIEW_DEFAULTS.sections,
      parts: LOCAL_PREVIEW_DEFAULTS.parts,
    });
  };

  const copyValues = async () => {
    await navigator.clipboard.writeText(JSON.stringify(state, null, 2));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[120] w-[min(22rem,calc(100vw-1.5rem))] font-sans">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-full border border-primary/40 bg-black/85 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Preview
        </button>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/12 bg-black/92 shadow-[0_24px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">Local preview</p>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setState(LOCAL_PREVIEW_DEFAULTS)} className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white" title="Reset">
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button type="button" onClick={copyValues} className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white" title="Copy values">
                {copied ? <Check className="h-3.5 w-3.5 text-primary" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
              <button type="button" onClick={() => setOpen(false)} className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="max-h-[min(72vh,38rem)] space-y-3 overflow-y-auto px-3 py-3">
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(LOCAL_PREVIEW_PRESETS).map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => applyPreset(name)}
                  className="rounded-full border border-white/12 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-white/70 hover:border-primary/40 hover:text-primary"
                >
                  {name}
                </button>
              ))}
            </div>

            <details open className="rounded-xl border border-primary/25 bg-primary/[0.04] px-2.5 py-2">
              <summary className="cursor-pointer text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-primary">
                Sunset hero — this shot
              </summary>
              <div className="mt-3 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={jumpToHero}
                    className="rounded-full border border-white/12 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-white/70 hover:text-primary"
                  >
                    Jump to it
                  </button>
                  <label className="flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-white/50">
                    Hide whole hero
                    <input
                      type="checkbox"
                      checked={state.sections.hook.hidden}
                      onChange={(event) => patchSection("hook", { hidden: event.target.checked })}
                      className="accent-primary"
                    />
                  </label>
                </div>
                <SliderRow
                  label="Whole hero opacity"
                  value={state.sections.hook.opacity}
                  onChange={(opacity) => patchSection("hook", { opacity })}
                />
                {PREVIEW_PARTS.map((part) => {
                  const current = state.parts[part.id];
                  return (
                    <div key={part.id} className="rounded-lg bg-black/40 px-2 py-2">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white/80">{part.label}</span>
                        <label className="flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-white/50">
                          Hide
                          <input
                            type="checkbox"
                            checked={current.hidden}
                            onChange={(event) => patchPart(part.id, { hidden: event.target.checked })}
                            className="accent-primary"
                          />
                        </label>
                      </div>
                      <SliderRow
                        label="Visibility"
                        value={current.opacity}
                        onChange={(opacity) => patchPart(part.id, { opacity })}
                      />
                    </div>
                  );
                })}
              </div>
            </details>

            <details open className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
              <summary className="cursor-pointer text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white">
                First hero — image
              </summary>
              <div className="mt-3 space-y-3">
                <SliderRow label="Image visibility" min={0} max={1} value={state.imgOpacity} onChange={(imgOpacity) => patch({ imgOpacity })} />
                <SliderRow label="Image brightness" min={0.3} max={1.4} value={state.imgBrightness} onChange={(imgBrightness) => patch({ imgBrightness })} />
                <SliderRow label="Image contrast" min={0.6} max={1.4} value={state.imgContrast} onChange={(imgContrast) => patch({ imgContrast })} />
                <SliderRow label="Black overlay" value={state.overlay} onChange={(overlay) => patch({ overlay })} />
                <SliderRow label="Center veil" value={state.radial} onChange={(radial) => patch({ radial })} />
                <SliderRow label="Top fade" value={state.edgeTop} onChange={(edgeTop) => patch({ edgeTop })} />
                <SliderRow label="Bottom fade" value={state.edgeBottom} onChange={(edgeBottom) => patch({ edgeBottom })} />
              </div>
            </details>

            <details open className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
              <summary className="cursor-pointer text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white">
                First hero — text
              </summary>
              <div className="mt-3 space-y-3">
                <SliderRow label="Text visibility" min={0.2} max={1} value={state.textOpacity} onChange={(textOpacity) => patch({ textOpacity })} />
                <SliderRow label="Text shadow" value={state.textShadow} onChange={(textShadow) => patch({ textShadow })} />
                <SliderRow label="Copy blur plate" value={state.veil} onChange={(veil) => patch({ veil })} />
                <SliderRow label="Plate blur size" min={0} max={80} step={1} value={state.veilBlur} onChange={(veilBlur) => patch({ veilBlur })} />
              </div>
            </details>

            <details className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
              <summary className="cursor-pointer text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white">
                Three things still
              </summary>
              <div className="mt-3 space-y-3">
                <SliderRow label="Image visibility" min={0.15} max={1} value={state.secondImgOpacity} onChange={(secondImgOpacity) => patch({ secondImgOpacity })} />
                <SliderRow label="Image brightness" min={0.3} max={1.4} value={state.secondImgBrightness} onChange={(secondImgBrightness) => patch({ secondImgBrightness })} />
                <SliderRow label="Black overlay" value={state.secondOverlay} onChange={(secondOverlay) => patch({ secondOverlay })} />
              </div>
            </details>

            <details open className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
              <summary className="cursor-pointer text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-white">
                Section visibility
              </summary>
              <div className="mt-3 space-y-3">
                {PREVIEW_SECTIONS.map((section) => {
                  const current = state.sections[section.id];
                  return (
                    <div key={section.id} className="rounded-lg bg-black/40 px-2 py-2">
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-white/80">{section.label}</span>
                        <label className="flex items-center gap-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-white/50">
                          Hide
                          <input
                            type="checkbox"
                            checked={current.hidden}
                            onChange={(event) => patchSection(section.id, { hidden: event.target.checked })}
                            className="accent-primary"
                          />
                        </label>
                      </div>
                      <SliderRow
                        label="Opacity"
                        value={current.opacity}
                        onChange={(opacity) => patchSection(section.id, { opacity })}
                      />
                    </div>
                  );
                })}
              </div>
            </details>

            <p className="text-[0.6rem] leading-5 text-white/35">
              Dev only. Values persist in this browser. Copy them when you land on a mix you want locked in.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocalPreviewPanel;
