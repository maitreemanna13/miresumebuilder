"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";

/**
 * "Signature Rose Stardust": a decorative, animated background layer —
 * floating luminous particles, slow pools of light and a few golden
 * sparkles. Pure CSS (transform and opacity only; styles in globals.css under
 * "Signature Rose Stardust"), so it costs no JavaScript per frame.
 *
 * Place it as the first child of a `relative isolate overflow-hidden`
 * section; it fills the section behind the content. Animations pause when
 * the section is off screen or the visitor presses pause, and are replaced by
 * a still composition when the visitor prefers reduced motion.
 */

// Deterministic pseudo-random numbers, so server and client render the same markup.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const r2 = (n: number) => Math.round(n * 100) / 100;

// Particles drift in clusters: each cluster is one animated layer (drift and
// fade) holding scattered, still particles. The browser updates every running
// animation on the main thread whenever it renders a frame there, so 8
// animated clusters cost far less than 72 animated particles; the particles
// are spread over the whole hero, so a cluster doesn't read as a group.
const CLUSTER_COUNT = 8;
const PARTICLE_COUNT = 72; // 36 are hidden on small screens
const CLUSTERS = (() => {
  const rand = seeded(20261205);
  const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const size = 1.5 + rand() * 3.5; // 1.5–5px
    return {
      cluster: i % CLUSTER_COUNT,
      // Half of each cluster's particles (alternating) show on small screens.
      mobile: (Math.floor(i / CLUSTER_COUNT) + i) % 2 === 0,
      style: {
        left: `${r2(rand() * 100)}%`,
        top: `${r2(15 + rand() * 90)}%`,
        width: `${r2(size)}px`,
        height: `${r2(size)}px`,
        "--sd-a": `${Math.round(45 + rand() * 45)}%`, // brightness
        "--sd-c": `var(--sd-p${(i % 3) + 1})`,
      } as CSSProperties,
    };
  });
  return Array.from({ length: CLUSTER_COUNT }, (_, c) => {
    const duration = 6 + rand() * 8; // 6–14s
    return {
      drift: `stardust-d${(c % 4) + 1}`,
      style: {
        animationDuration: `${r2(duration)}s`,
        // Negative delays: the field is already in motion on first paint.
        animationDelay: `${r2(-rand() * duration)}s`,
      } as CSSProperties,
      particles: particles.filter((p) => p.cluster === c),
    };
  });
})();

// Pools of light: position, size, colour and timing. The first two lie under
// the hero copy, so in light mode they are pearl (lighter than the base) and
// never reduce text contrast. The third sits behind the editor preview on
// wide screens and is the strongest.
const GLOWS = [
  { left: "-8%", top: "-20%", width: "46rem", "--sd-c": "var(--sd-g1)", animationDuration: "18s", animationDelay: "-4s" },
  { left: "28%", top: "45%", width: "40rem", "--sd-c": "var(--sd-g4)", animationDuration: "15s", animationDelay: "-9s" },
  { left: "52%", top: "-5%", width: "52rem", "--sd-c": "var(--sd-g3)", animationDuration: "20s", animationDelay: "-2s" },
  { left: "75%", top: "40%", width: "34rem", "--sd-c": "var(--sd-g2)", animationDuration: "13s", animationDelay: "-6s" },
] as unknown as CSSProperties[];

const SPARKLES = (() => {
  const rand = seeded(5051);
  return Array.from({ length: 7 }, (_, i) => {
    const duration = 5 + rand() * 5; // 5–10s
    return {
      mobile: i < 4,
      size: Math.round(9 + rand() * 7),
      style: {
        left: `${r2(6 + rand() * 88)}%`,
        top: `${r2(8 + rand() * 80)}%`,
        animationDuration: `${r2(duration)}s`,
        animationDelay: `${r2(-rand() * duration)}s`,
      } as CSSProperties,
    };
  });
})();

export function SignatureStardustBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);

  // Stop animating while the hero is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={ref}
        aria-hidden
        data-paused={userPaused || !visible ? "true" : undefined}
        className="stardust pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {GLOWS.map((style, i) => (
          <span key={`g${i}`} className={`stardust-glow ${i === 2 ? "stardust-glow-strong" : ""}`} style={style} />
        ))}
        {CLUSTERS.map((c, ci) => (
          <span key={`c${ci}`} className={`stardust-cluster ${c.drift}`} style={c.style}>
            {c.particles.map((p, i) => (
              <span key={i} className={`stardust-particle ${p.mobile ? "" : "stardust-wide"}`} style={p.style} />
            ))}
          </span>
        ))}
        {SPARKLES.map((s, i) => (
          <svg
            key={`s${i}`}
            className={`stardust-sparkle ${s.mobile ? "" : "stardust-wide"}`}
            style={s.style}
            width={s.size}
            height={s.size}
            viewBox="0 0 24 24"
          >
            <path d="M12 0C12.9 7.6 16.4 11.1 24 12C16.4 12.9 12.9 16.4 12 24C11.1 16.4 7.6 12.9 0 12C7.6 11.1 11.1 7.6 12 0Z" />
          </svg>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setUserPaused((p) => !p)}
        aria-pressed={userPaused}
        aria-label={userPaused ? "Resume background animation" : "Pause background animation"}
        title={userPaused ? "Resume background animation" : "Pause background animation"}
        className="absolute bottom-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full text-muted opacity-60 transition-opacity hover:bg-surface/70 hover:opacity-100 focus-visible:opacity-100 motion-reduce:hidden"
      >
        {userPaused ? <Play aria-hidden className="h-3.5 w-3.5" /> : <Pause aria-hidden className="h-3.5 w-3.5" />}
      </button>
    </>
  );
}
