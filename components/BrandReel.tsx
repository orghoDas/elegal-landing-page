"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Icon } from "@/components/Icon";

// eLegal's brand reel for the hero. Every shape comes from eLegal's own mark:
// the rounded square with two diagonal stripes. No crossfades: each change of
// scene is made by a hard-edged shape from the mark (see "Transitions" in globals.css):
//   mark → stretch      the box collapses into its stripe, which swings flat into the bar
//   stretch → cite      the gold opens through the mark's two stripes
//   cite → nations      the card shrinks onto the Scotland tile under a dropping shutter
//   nations → workspace the green slides in as three rows, one per row of the grid
//   workspace → lockup  the tiles stack into the mark's box, which opens out into the scene
//   lockup → mark       a match cut: the mark slides and grows to centre as the words drop
// The first scene is the server-rendered state; with reduced motion it holds there.

const SCENES = [
  { id: "mark", hold: 2700 },
  { id: "stretch", hold: 3300 },
  { id: "cite", hold: 3200 },
  { id: "nations", hold: 3100 },
  { id: "workspace", hold: 3200 },
  { id: "lockup", hold: 3800 },
] as const;

// The outgoing scene is removed when the incoming wrapper's entrance ends (the
// last part of every transition); this timer is only a fallback, so it runs long.
const TRANSITION_FALLBACK_MS = 1500;

type SceneId = (typeof SCENES)[number]["id"];

// The mark, drawn so its two stripes can slide in separately.
function Mark({ className }: { className?: string }) {
  // Two marks are on screen while the lockup hands over to the opening scene, so
  // each needs its own clip id; a shared one leaves the survivor pointing at a
  // clip that disappears with the outgoing scene.
  const clipId = `rm-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg className={`rm ${className ?? ""}`} viewBox="200 200 800 800" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <rect x="200" y="200" width="800" height="800" rx="96" />
        </clipPath>
      </defs>
      <rect className="rm-box" x="200" y="200" width="800" height="800" rx="96" />
      <g clipPath={`url(#${clipId})`}>
        <path className="rm-s1" d="M200 739.286L703.333 200H783.333L200 825V739.286Z" />
        <path className="rm-s2" d="M416.667 1000L1000 375V460.714L496.667 1000H416.667Z" />
      </g>
    </svg>
  );
}

function Corner({ dark }: { dark?: boolean }) {
  return (
    <div className={`r-corner${dark ? " dark" : ""}`}>
      <span>
        eLegal<small>UK</small>
      </span>
      <i className="r-hatch" />
    </div>
  );
}

const workspaceTiles = [
  { label: "Matters", kind: "solid" },
  { label: "Billing & time", kind: "hatch" },
  { label: "AML / KYC", kind: "cream" },
  { label: "Calendar", kind: "hatch" },
  { label: "Ask AI", kind: "mint" },
  { label: "Clients", kind: "solid" },
  { label: "Invoices", kind: "cream" },
  { label: "Templates", kind: "hatch" },
  { label: "Accounts", kind: "solid" },
];

function Scene({ id }: { id: SceneId }) {
  switch (id) {
    case "mark":
      return (
        <div className="sc sc-mark">
          <Mark />
          <p className="r-word">
            eLegal<small>UK</small>
          </p>
        </div>
      );
    case "stretch":
      return (
        <div className="sc sc-stretch">
          <Corner />
          <div className="r-bar">
            <i className="r-hatch" />
            <span />
          </div>
          <div className="r-panel">
            <p>
              Reads the
              <br />
              law first.
            </p>
            <small>Drafted from official text, checked by a second AI.</small>
          </div>
        </div>
      );
    case "cite":
      return (
        <div className="sc sc-cite">
          <Corner dark />
          <div className="r-cite">
            <div className="r-rails">
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="r-cite-card">
              <small>Every answer, cited</small>
              <b>s. 86</b>
              <p>Employment Rights Act 1996</p>
              <em>Quoted from legislation.gov.uk</em>
            </div>
          </div>
        </div>
      );
    case "nations":
      return (
        <div className="sc sc-nations">
          <Corner dark />
          <div className="r-grid4">
            <div className="t-a">
              <span>England</span>
            </div>
            <div className="t-b">
              <span>Wales</span>
            </div>
            <div className="t-c">
              <span>Scotland</span>
            </div>
            <div className="t-d">
              <span>Northern Ireland</span>
            </div>
          </div>
          <p className="r-line">All four UK nations.</p>
        </div>
      );
    case "workspace":
      return (
        <div className="sc sc-workspace">
          <Corner />
          <div className="r-grid9">
            {workspaceTiles.map((tile, i) => (
              <div
                className={`k-${tile.kind}`}
                key={tile.label}
                // --cx/--cy point each tile at the grid's centre, for gathering into the mark.
                style={{ animationDelay: `${0.25 + i * 0.09}s`, "--cx": 1 - (i % 3), "--cy": 1 - Math.floor(i / 3) } as CSSProperties}
              >
                <span>{tile.label}</span>
              </div>
            ))}
          </div>
          <p className="r-line">One workspace for the whole firm.</p>
        </div>
      );
    case "lockup":
      return (
        <div className="sc sc-lockup">
          <div className="r-lock">
            <Mark />
            <p className="r-word">
              eLegal<small>UK</small>
            </p>
          </div>
          <p className="r-tag">Practice management and legal AI for UK law firms.</p>
        </div>
      );
  }
}

export function BrandReel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);
  const [cuts, setCuts] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const scene = SCENES[index];

  // Play only while on screen and the tab is visible; never with reduced motion.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let onScreen = false;
    const sync = () => setRunning(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });
    observer.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!running || paused) return;
    const timer = setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % SCENES.length);
      setCuts((n) => n + 1);
    }, scene.hold);
    return () => clearTimeout(timer);
  }, [running, paused, index, scene.hold]);

  // The outgoing scene stays mounted while it hands over to the incoming one.
  useEffect(() => {
    if (prev === null) return;
    const timer = setTimeout(() => setPrev(null), TRANSITION_FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [prev, cuts]);

  return (
    <div className={`reel${paused ? " paused" : ""}`} ref={rootRef}>
      {/* The scenes are decorative; only the pause control is exposed. */}
      <div className="reel-scenes" aria-hidden="true">
      {/* Keys follow the cut count, so the outgoing scene keeps its element (and
          its finished state) while the incoming one mounts fresh and replays.
          Both wrappers are named after the incoming scene, which picks the move. */}
      {prev !== null && (
        <div className={`sc-wrap out out-${scene.id}`} key={cuts - 1}>
          <Scene id={SCENES[prev].id} />
        </div>
      )}
      <div
        className={`sc-wrap${cuts > 0 ? ` in in-${scene.id}` : ""}`}
        key={cuts}
        // Only this wrapper's entrance counts, not the scene's own animations.
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget) setPrev(null);
        }}
      >
        <Scene id={scene.id} />
      </div>
      </div>
      {/* WCAG 2.2.2: the reel loops for more than five seconds, so it can be paused. */}
      <button
        type="button"
        className="reel-pause"
        aria-pressed={paused}
        aria-label={paused ? "Play the brand animation" : "Pause the brand animation"}
        onClick={() => setPaused((value) => !value)}
      >
        <Icon name={paused ? "play" : "pause"} />
      </button>
    </div>
  );
}