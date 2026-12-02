import { Fragment, useContext, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { rasterFromUrl, type RasterImage } from "../../core";
import { APPS, DEFAULT_ACCENT, routableApps, type AppMeta } from "../app-registry";
import { batchSummary, processBatch, type BatchItem, type BatchRun } from "../batch";
import { demoBatchSources, type DemoRef } from "../judge-demo";
import { RouteContext } from "../route-context";
import { offerRoutedScan } from "../routed-scan";
import { useSessionState } from "../session-state";
import { unwarpRaster } from "../unwarp";
import { xrayModel } from "../xray";
import { AutoRoutePanel } from "./AutoRoutePanel";
import { Icon } from "./Icon";
import { SkeletonGuide } from "./SkeletonGuide";
import { Button, StatusBadge } from "./ui";
import { ArtifactRow } from "./HomeArtifacts";
import { TrickOrTreatButton, TrickOrTreatScene } from "./TrickOrTreatScene";
import { DriftingGhosts, GhostGuide, HOME_CSS } from "./HomeGhosts";
import { HEADLINE, HOME_MOTION_CSS } from "./HomeMotion";
import { usePointerLight } from "../motion/pointer";
import { prefersReducedMotion } from "../motion/reduced";
import { XRayOverlay } from "./XRayOverlay";

/** What every app gets from the skeleton, listed on the Scaffold Your Next App card. */
export const INHERITED = [
  "Scan Any Card auto-route and batch save",
  "Optical X-Ray and Raw vs. Unwarped",
  "Audio lock-on chime for the webcam",
  "Read Aloud and Copy Quick Update",
  "Translate card with any-script PDF text",
  "High-Visibility and Icon-Anchored print",
  "Multi-sheet PDF packs",
  "Offline PWA, saved cards, accessible workspace",
];

interface Shown {
  ref: DemoRef;
  item: BatchItem;
  raster: RasterImage;
}

/** The unwarped card on a canvas (display only). */
function Flat({ shown }: { shown: Shown }) {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!shown.item.result || !shown.item.layout || !c.current) return;
    const flat = unwarpRaster(shown.raster, shown.item.result, shown.item.layout, 2);
    if (!flat) return;
    c.current.width = flat.width;
    c.current.height = flat.height;
    c.current.getContext("2d")?.putImageData(new ImageData(new Uint8ClampedArray(flat.data), flat.width, flat.height), 0, 0);
  }, [shown]);
  return <canvas ref={c} role="img" aria-label={`${shown.ref.sample.title} after optical unwarping`} className="block w-full rounded-lg border-2 border-slate-600 bg-slate-900" />;
}

/** One decoded card of the mixed batch: X-Ray on the photo, the unwarped card, and its app. */
function ShowcaseCard({ shown, onOpen }: { shown: Shown; onOpen: () => void }) {
  const app = APPS.find((a) => a.id === shown.item.appId);
  const accent = app?.accent ?? DEFAULT_ACCENT;
  const model = shown.item.result && shown.item.layout ? xrayModel(shown.item.result, shown.item.layout) : null;
  return (
    <li className="m-deal rounded-2xl border-2 border-slate-700 bg-slate-900/90 p-4 text-slate-100" style={{ borderTopColor: accent.strong, borderTopWidth: 8, "--i": shown.item.index } as CSSProperties}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xl font-extrabold text-amber-200">{shown.ref.sample.title}</p>
        {shown.item.status === "ready" ? <StatusBadge tone="good">Ready</StatusBadge> : <StatusBadge tone="warn">{`${shown.item.unclear} unclear`}</StatusBadge>}
      </div>
      <p className="text-lg">
        Routed to <strong>{shown.item.appLabel}</strong> by its card ID, in {Math.max(1, Math.round(shown.item.decodeMs))} ms.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <figure>
          <div className="relative overflow-hidden rounded-lg border-2 border-slate-600 bg-slate-800">
            <img src={shown.ref.sample.src} alt={`${shown.ref.sample.title}: photo with the Optical X-Ray`} className="block w-full" />
            {model && <XRayOverlay model={model} width={shown.raster.width} height={shown.raster.height} />}
          </div>
          <figcaption className="mt-1 text-lg font-bold">X-Ray</figcaption>
        </figure>
        <figure>
          <Flat shown={shown} />
          <figcaption className="mt-1 text-lg font-bold">Unwarped</figcaption>
        </figure>
      </div>
      {app && (
        <Button className="mt-3" icon={app.icon} onClick={onOpen}>
          {`Open in ${app.shortLabel ?? app.label}`}
        </Button>
      )}
    </li>
  );
}

/**
 * One sample card per app for the mixed-domain demo: the app's declared `demo.batch` sample, else
 * its first sample with a photo. Pure, so the choice is unit tested.
 */
export function mixedDomainRefs(apps: Pick<AppMeta, "id" | "label" | "samples" | "demo">[]): DemoRef[] {
  return apps.flatMap((a) => {
    const sample = a.samples?.find((s) => s.id === a.demo?.batch && s.src) ?? a.samples?.find((s) => s.src);
    return sample ? [{ appId: a.id, appLabel: a.label, sample }] : [];
  });
}

export const DEMO_LABEL = "Run Mixed-Domain Auto-Route Demo";

/** The whole idea in 3 steps, for someone who has never heard of it. */
export const HOME_STEPS = ["Print a card", "Mark it with a pen", "Snap one photo"] as const;

/** Focus rings on the dark stage are yellow (`.on-dark`), 4 px, from index.css. */
const CTA =
  "home-cta inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-amber-400 px-7 py-3 text-lg font-black text-slate-950 shadow-[0_0_30px_rgba(251,146,60,0.6)] transition-[background-color] hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-70";
const GHOST =
  "inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-purple-400/60 bg-transparent px-7 py-3 text-lg font-bold text-purple-100 transition-[background-color,border-color] hover:border-purple-300 hover:bg-purple-900/30";

/** The mixed-domain demo: one click sends a real card from every app through Scan Any Card. */
export function MixedBatchShowcase({ secondary }: { secondary?: ReactNode }) {
  const onRoute = useContext(RouteContext);
  const refs = useMemo(() => mixedDomainRefs(APPS), []);
  const [busy, setBusy] = useState(false);
  const [run, setRun] = useSessionState<{ run: BatchRun; rasters: RasterImage[] } | null>("home.mixed-batch", null);
  const [error, setError] = useState("");
  const go = async () => {
    setBusy(true);
    setError("");
    try {
      const rasters = await Promise.all(refs.map((r) => rasterFromUrl(r.sample.src)));
      const result = await processBatch(
        demoBatchSources(refs, async (r) => rasters[refs.indexOf(r)]),
        routableApps(),
      );
      setRun({ run: result, rasters });
    } catch {
      setError("The sample photos could not be loaded.");
    } finally {
      setBusy(false);
    }
  };
  const shown: Shown[] = run ? run.run.items.flatMap((item, i) => (item.result && refs[i] ? [{ ref: refs[i], item, raster: run.rasters[i] }] : [])) : [];
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center gap-4">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {refs.length >= 2 && (
            <button type="button" className={CTA} onClick={() => void go()} disabled={busy}>
              <Icon name="upload" />
              {busy ? "Decoding..." : DEMO_LABEL}
            </button>
          )}
          {secondary}
        </div>
        <p role="status" aria-live="polite" className="min-h-7 text-center text-lg font-bold text-slate-100">
          {error || (run ? batchSummary(run.run) : "")}
        </p>
        {!run && !error && <p className="-mt-2 max-w-xl text-center text-lg text-slate-300">One tap reads 3 real card photos on this device and sends each one to the right app.</p>}
      </div>
      {shown.length > 0 && (
        <section
          id="home-mixed-drawer"
          aria-labelledby="home-mixed"
          className="rounded-3xl border border-purple-700/50 bg-slate-900/90 p-5 shadow-2xl shadow-purple-900/40 sm:p-7"
        >
          <h2 id="home-mixed" className="text-2xl font-black tracking-tight text-amber-200">
            {`One engine, ${shown.length} domains, one click`}
          </h2>
          <p className="mt-1 text-lg text-slate-300">
            The same offline decoder found the 4 corners, unwarped each card, read every bubble and routed each one to its own app by its printed card ID.
          </p>
          <ul className="mt-4 grid gap-4 text-slate-100 lg:grid-cols-3" aria-label="Decoded cards">
            {shown.map((s) => (
              <ShowcaseCard
                key={s.item.index}
                shown={s}
                onOpen={() => {
                  const app = routableApps().find((a) => a.id === s.item.appId);
                  if (!app || !s.item.result || !s.item.layout || !onRoute) return;
                  offerRoutedScan(
                    {
                      source: "sample",
                      label: s.ref.sample.title,
                      imageUrl: s.ref.sample.src,
                      width: s.raster.width,
                      height: s.raster.height,
                      result: s.item.result,
                      layout: s.item.layout,
                      decodeMs: s.item.decodeMs,
                      scannedAt: new Date(),
                    },
                    { xray: true },
                  );
                  onRoute(app);
                }}
              />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** The haunted drafting table: near-black desk with purple/orange glows and a faint pencil grid. */
const STAGE: CSSProperties = {
  backgroundColor: "#090C14",
  backgroundImage:
    "radial-gradient(ellipse 60% 40% at 30% 20%, rgba(168,85,247,0.18), transparent 70%), radial-gradient(ellipse 50% 35% at 70% 30%, rgba(251,146,60,0.15), transparent 70%), radial-gradient(ellipse 120% 80% at 50% 120%, rgba(0,0,0,0.55), transparent 60%), linear-gradient(rgba(148,163,184,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.04) 1px, transparent 1px)",
  backgroundSize: "100% 100%, 100% 100%, 100% 100%, 44px 44px, 44px 44px",
};

/** A dark red night with purple mist over the desk. */
const NIGHT_CSS = `.home-night { background: radial-gradient(ellipse 90% 55% at 70% 100%, rgba(153, 27, 27, 0.28), transparent 70%), radial-gradient(ellipse 50% 40% at 20% 80%, rgba(88, 28, 135, 0.25), transparent 70%), linear-gradient(to bottom, rgba(2, 6, 23, 0.55), rgba(69, 10, 10, 0.18) 80%); }`;

/** A printed-card corner marker, as decoration on the stage corners. */
function Fiducial({ className, i }: { className: string; i: number }) {
  return (
    <span aria-hidden className={`m-slam pointer-events-none absolute hidden h-9 w-9 border-[5px] border-slate-500/50 sm:block ${className}`} style={{ "--i": i } as CSSProperties}>
      <span className="absolute inset-[6px] bg-slate-500/50" />
    </span>
  );
}

/** The default landing view: the haunted drafting table with its 3 paper artifacts and the mixed-domain demo. */
export function SkeletonHome() {
  const onRoute = useContext(RouteContext);
  const [hint, setHint] = useState<string | null>(null);
  const ids = APPS.map((a) => a.id);
  const stage = useRef<HTMLElement>(null);
  usePointerLight(stage);
  return (
    <>
      <style>{HOME_CSS + HOME_MOTION_CSS + NIGHT_CSS}</style>
      <section ref={stage} aria-labelledby="home-title" className="on-dark relative min-h-[calc(100svh-4.5rem)] overflow-hidden text-white" style={STAGE}>
        <div aria-hidden="true" className="home-night pointer-events-none absolute inset-0" />
        <TrickOrTreatScene />
        <div aria-hidden="true" className="lit-layer tot-flash z-[1]" />
        <div aria-hidden="true" className="lit-layer home-lamp" />
        <div aria-hidden="true" className="lit-layer home-grid-glow" />
        <div aria-hidden="true" className="home-scan" />
        <DriftingGhosts />
        <Fiducial className="left-5 top-5" i={0} />
        <Fiducial className="right-5 top-5" i={1} />
        <Fiducial className="bottom-5 left-5" i={2} />
        <Fiducial className="bottom-5 right-5" i={3} />
        <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-8 sm:py-10">
          <header className="mx-auto max-w-4xl text-center">
            <p className="m-rise text-base font-bold uppercase tracking-[0.3em] text-amber-200">PaperBridge Skeleton</p>
            <h1 id="home-title" className="mt-3 text-5xl font-black leading-[1.05] tracking-tight text-white sm:text-6xl spooky" style={{ "--d": "120ms" } as CSSProperties}>
              {HEADLINE.map((w, i) => (
                <Fragment key={w.t}>
                  <span className={`m-word ${"accent" in w ? "text-amber-200" : ""}`} style={{ "--i": i } as CSSProperties}>
                    {w.t}
                  </span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="m-rise mx-auto mt-5 max-w-2xl text-xl leading-relaxed text-slate-300" style={{ "--d": "620ms" } as CSSProperties}>
              Offline-first deterministic paper scanning across healthcare, classrooms, and physical puzzle games.
            </p>
            <p className="m-rise mx-auto mt-4 max-w-3xl text-xl font-semibold leading-snug text-white" data-testid="home-promise" style={{ "--d": "760ms" } as CSSProperties}>
              Fill in a paper card with a pen, take one photo, and PaperBridge reads it on your own device. No account, no upload, no AI guessing: anything it cannot read goes to a person.
            </p>
            <ol aria-label="How PaperBridge works" className="mt-4 flex flex-wrap justify-center gap-2" data-steps="home">
              {HOME_STEPS.map((st, i) => (
                <li key={st} className="m-pop inline-flex items-center gap-2 rounded-full border border-amber-400/50 bg-slate-900/70 px-4 py-1 text-lg font-bold text-amber-100" style={{ "--i": i, "--d": "900ms" } as CSSProperties}>
                  <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-amber-400 text-base font-black text-slate-950">
                    {i + 1}
                  </span>
                  {st}
                </li>
              ))}
            </ol>
          </header>
          <GhostGuide hint={hint} />
          <MixedBatchShowcase
            secondary={
              <>
              <TrickOrTreatButton onPress={() => document.getElementById("home-worlds")?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" })} />
              <span onMouseEnter={() => setHint("scaffold")} onMouseLeave={() => setHint(null)} onFocus={() => setHint("scaffold")} onBlur={() => setHint(null)}>
                <SkeletonGuide
                  className={GHOST}
                  label={
                    <span>
                      Scaffold Your Next App (<code className="font-mono">npm run create-app</code>)
                    </span>
                  }
                />
              </span>
              </>
            }
          />
          <div id="home-worlds" className="scroll-mt-24">
            <ArtifactRow ids={ids} onHint={setHint} />
          </div>
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-lg font-bold text-slate-200">Every world inherits from the skeleton:</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2" aria-label="What every app inherits">
              {INHERITED.map((i) => (
                <li key={i} className="rounded-full border border-purple-700/40 bg-slate-900/70 px-3 py-1 text-base text-slate-200">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {onRoute && (
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <AutoRoutePanel onRoute={onRoute} />
        </div>
      )}
    </>
  );
}
