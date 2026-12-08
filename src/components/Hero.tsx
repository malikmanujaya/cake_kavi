"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { cakeBySlug, heroSlides, rupees } from "@/data/cakes";
import { useCart } from "@/lib/cart";
import { ArrowIcon, BagIcon, MinusIcon, PlusIcon } from "./icons";

/*
 * Split-word hero. "CAKE" sits behind two round cakes and "KAVI" in front of
 * them. Every few seconds the cakes fly out of the top, the next pair rises
 * from below and the background crossfades to the next colour. The small
 * cake is always the one coming up next.
 *
 * Stage sizes are in frame units (--f) on a 1440 x 900 design; motion is
 * sampled every 20 ms from closed-form curves and played with the Web
 * Animations API.
 */

const slides = heroSlides.map((s) => ({ ...s, cake: cakeBySlug(s.slug)! }));
const N = slides.length;
const HOLD = 3400;
const TRANSITION = 1030;

type Anim = Animation;

/** Exponential ease-out that starts at 1 and lands exactly on 0 at T. */
const decay = (k: number, T: number) => (t: number) =>
  (Math.exp(-k * t) - Math.exp(-k * T)) / (1 - Math.exp(-k * T));

/** Keyframes sampled every 20 ms from fn(t in seconds), played linearly. */
function sampled(el: Element, T: number, delay: number, fn: (t: number) => string): Anim {
  const kf: Keyframe[] = [];
  const total = T * 1000;
  for (let ms = 0; ms < total; ms += 20) kf.push({ transform: fn(ms / 1000), offset: ms / total });
  kf.push({ transform: fn(T), offset: 1 });
  return el.animate(kf, { duration: total, delay, fill: "both", easing: "linear" });
}

function fade(el: Element | null, delay: number, duration: number, y: number): Anim | null {
  if (!el) return null;
  return el.animate(
    [
      { opacity: 0, transform: `translateY(${y}px)` },
      { opacity: 1, transform: "none" },
    ],
    { duration, delay, fill: "both", easing: "cubic-bezier(.2,.75,.25,1)" },
  );
}

const REST = { small: -8, big: 0 };

export default function Hero() {
  const { add } = useCart();
  const [index, setIndex] = useState(0);
  const [sizeIdx, setSizeIdx] = useState(0);

  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const bgA = useRef<HTMLDivElement>(null);
  const bgB = useRef<HTMLDivElement>(null);
  const info = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);

  const cur = useRef(0);
  const running = useRef<{ anims: Anim[]; done: () => void } | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const reduced = useRef(false);
  const goRef = useRef<(dir: 1 | -1, target?: number) => void>(() => {});

  const slide = slides[index];
  const size = slide.cake.sizes[Math.min(sizeIdx, slide.cake.sizes.length - 1)];

  const f = () => (frame.current ? frame.current.getBoundingClientRect().width / 1440 : 1);
  const cakeEl = (i: number, kind: "big" | "small") =>
    root.current?.querySelector<HTMLElement>(`.cake.${kind}.s${i}`) ?? null;

  const schedule = useCallback((wait = HOLD + TRANSITION) => {
    window.clearTimeout(timer.current);
    if (reduced.current || document.hidden) return;
    timer.current = window.setTimeout(() => goRef.current(1), wait);
  }, []);

  const finishRunning = () => {
    const r = running.current;
    if (!r) return;
    r.anims.forEach((a) => a.finish());
    r.done();
    running.current = null;
  };

  const setColours = (i: number) => {
    const el = root.current;
    if (!el) return;
    el.style.setProperty("--c", slides[i].color);
    el.style.setProperty("--accent", slides[i].accent);
    document.documentElement.style.setProperty("--hc", slides[i].color);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", slides[i].color);
  };

  /** Move to the next (dir 1) or previous (dir -1) slide. */
  const go = useCallback(
    (dir: 1 | -1, target?: number) => {
      finishRunning();
      const from = cur.current;
      const to = target ?? (from + dir + N) % N;
      if (to === from) return;
      cur.current = to;
      const vh = window.innerHeight;
      const u = f();
      const anims: Anim[] = [];

      if (reduced.current) {
        setColours(to);
        root.current?.querySelectorAll(".cake").forEach((c) => c.classList.remove("on"));
        cakeEl(to, "small")?.classList.add("on");
        cakeEl(to, "big")?.classList.add("on");
        if (bgA.current) bgA.current.style.setProperty("--bc", slides[to].color);
        setIndex(to);
        setSizeIdx(0);
        return;
      }

      // 1. Old pair leaves through the top (or the bottom when going back).
      (["small", "big"] as const).forEach((kind, k) => {
        const el = cakeEl(from, kind);
        if (!el) return;
        el.getAnimations().forEach((a) => a.cancel());
        const r = el.getBoundingClientRect();
        const out = dir === 1 ? -(r.bottom + 40) : vh - r.top + 40;
        const side = kind === "small" ? -50 : 15;
        const tilt = kind === "small" ? -8 : 10;
        const rest = REST[kind];
        anims.push(
          sampled(el, 0.28, k * 15, (t) => {
            const p = t / 0.28;
            const q = Math.pow(p, 1.5);
            return `translate(${side * q}px, ${out * q}px) rotate(${rest + tilt * p}deg)`;
          }),
        );
      });

      // 2. New pair glides in from below (or above).
      const e = decay(7.5, 0.75);
      (["small", "big"] as const).forEach((kind) => {
        const el = cakeEl(to, kind);
        if (!el) return;
        el.getAnimations().forEach((a) => a.cancel());
        el.classList.add("on");
        const r = el.getBoundingClientRect();
        const start = dir === 1 ? vh - r.top + 10 : -(r.bottom + 10);
        const dx = (kind === "small" ? 53 : -25) * u;
        const rot = kind === "small" ? 6 : -8;
        const rest = REST[kind];
        anims.push(
          sampled(el, 0.75, kind === "small" ? 120 : 150, (t) => {
            const v = e(t);
            return `translate(${dx * v}px, ${start * v}px) rotate(${rest + rot * v}deg)`;
          }),
        );
      });

      // 3. Text swaps out and back in around the landing.
      const txt = [info.current, priceRef.current].filter(Boolean) as HTMLElement[];
      txt.forEach((el) =>
        anims.push(
          el.animate(
            [
              { opacity: 1, transform: "none" },
              { opacity: 0, transform: "translateY(-8px)", offset: 0.35 },
              { opacity: 0, transform: "translateY(10px)", offset: 0.5 },
              { opacity: 1, transform: "none" },
            ],
            { duration: 820, delay: 160, easing: "cubic-bezier(.3,.6,.3,1)" },
          ),
        ),
      );

      // 4. Background crossfade as the new cakes land.
      const b = bgB.current;
      if (b) {
        b.style.setProperty("--bc", slides[to].color);
        anims.push(b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 230, delay: 470, fill: "both", easing: "ease-in-out" }));
      }
      const swap = window.setTimeout(() => {
        setColours(to);
        setIndex(to);
        setSizeIdx(0);
      }, 470);

      const done = () => {
        window.clearTimeout(swap);
        setColours(to);
        setIndex(to);
        bgA.current?.style.setProperty("--bc", slides[to].color);
        b?.getAnimations().forEach((a) => a.cancel());
        (["small", "big"] as const).forEach((kind) => {
          const el = cakeEl(from, kind);
          el?.classList.remove("on");
          el?.getAnimations().forEach((a) => a.cancel());
        });
      };
      running.current = { anims, done };
      Promise.all(anims.map((a) => a.finished))
        .then(() => {
          if (running.current?.anims === anims) {
            done();
            running.current = null;
          }
        })
        .catch(() => {});
      schedule();
    },
    [schedule],
  );
  useEffect(() => {
    goRef.current = go;
  }, [go]);

  // Load sequence, autoplay, swipe.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setColours(0);
    const html = document.documentElement;
    const failsafe = window.setTimeout(() => html.classList.remove("pre"), 5000);

    const play = () => {
      html.classList.remove("pre");
      if (reduced.current) return;
      const u = f();
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      el.querySelector(".bloom")?.animate(
        [
          { opacity: 1, transform: "scale(1.06)" },
          { opacity: 0, transform: "scale(.86)" },
        ],
        { duration: 260, easing: "cubic-bezier(.3,.6,.3,1)", fill: "both" },
      );
      const head = document.querySelectorAll(".site-header > div > *");
      head.forEach((h, i) => fade(h, 167 + 70 * i, 380, 6));

      const w1 = el.querySelector<HTMLElement>(".w1");
      const w2 = el.querySelector<HTMLElement>(".w2");
      const glide = decay(5.5, 1);
      if (w1) {
        const r = w1.getBoundingClientRect();
        const sx = -(r.right) - 4;
        sampled(w1, 1, 233, (t) => `translateX(${sx * glide(t)}px)`);
        w1.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1, delay: 233, fill: "both" });
      }
      if (w2) {
        const r = w2.getBoundingClientRect();
        const sx = vw - r.left + 4;
        sampled(w2, 1, 300, (t) => `translateX(${sx * glide(t)}px)`);
        w2.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1, delay: 300, fill: "both" });
      }

      const slow = decay(4.6, 0.9);
      ([
        ["small", 400, 160, 53, 6],
        ["big", 430, 60, -25, -8],
      ] as const).forEach(([kind, delay, L, x0, rot]) => {
        const c = cakeEl(0, kind);
        if (!c) return;
        const r = c.getBoundingClientRect();
        const y0 = vh - r.top + 10;
        const Lp = L * u;
        sampled(c, 0.9, delay, (t) => {
          const s = slow(t);
          const y = (y0 - Lp) * Math.exp(-14 * t) + Lp * s;
          return `translate(${x0 * u * s}px, ${y}px) rotate(${REST[kind] + rot * s}deg)`;
        });
        c.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1, delay, fill: "both" });
      });

      fade(el.querySelector(".para"), 567, 420, 8);
      fade(el.querySelector(".count"), 640, 420, 8);
      const infoKids = el.querySelectorAll(".info > *");
      infoKids.forEach((k, i) => fade(k, 733 + 80 * i, 420, 14));
      const buyKids = el.querySelectorAll(".buy > *");
      buyKids.forEach((k, i) => fade(k, 933 + 80 * i, 420, 14));
      schedule(1600 + HOLD);
    };

    // Start once fonts and the first cakes are decoded (2.5 s failsafe).
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      play();
    };
    const imgs = [...el.querySelectorAll<HTMLImageElement>(".cake.s0 img")];
    Promise.all([document.fonts.ready, ...imgs.map((i) => i.decode().catch(() => {}))]).then(start);
    const fallback = window.setTimeout(start, 2500);

    const vis = () => (document.hidden ? window.clearTimeout(timer.current) : schedule());
    document.addEventListener("visibilitychange", vis);

    // Swipe / drag: horizontal on touch, either axis with a mouse.
    let sx = 0,
      sy = 0,
      down = false;
    const pd = (e: PointerEvent) => {
      if ((e.target as Element).closest("a,button")) return;
      down = true;
      sx = e.clientX;
      sy = e.clientY;
      window.clearTimeout(timer.current);
    };
    const pu = (e: PointerEvent) => {
      if (!down) return;
      down = false;
      const dx = e.clientX - sx;
      const dy = e.clientY - sy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 40) {
        const d = Math.abs(dx) > Math.abs(dy) ? dx : e.pointerType === "mouse" ? dy : 0;
        if (d) go(d < 0 ? 1 : -1);
        else schedule();
      } else schedule();
    };
    const pc = () => {
      down = false;
      schedule();
    };
    el.addEventListener("pointerdown", pd);
    window.addEventListener("pointerup", pu);
    el.addEventListener("pointercancel", pc);

    return () => {
      window.clearTimeout(failsafe);
      window.clearTimeout(fallback);
      window.clearTimeout(timer.current);
      document.removeEventListener("visibilitychange", vis);
      el.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointerup", pu);
      el.removeEventListener("pointercancel", pc);
      html.classList.remove("pre");
      document.documentElement.style.removeProperty("--hc");
    };
  }, [go, schedule]);

  /** Any hand on the controls gives the visitor a longer look. */
  const hold = () => schedule(9000);

  return (
    <section ref={root} className="hero" aria-roledescription="carousel" aria-label="Signature cakes">
      <script
        // Hide the hero pieces before first paint so the entrance can play.
        dangerouslySetInnerHTML={{
          __html:
            "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('pre')",
        }}
      />
      <div ref={bgA} className="bg" style={{ ["--bc" as string]: slides[0].color }} />
      <div ref={bgB} className="bg" style={{ opacity: 0, ["--bc" as string]: slides[1].color }} />
      <span className="sprinkles" aria-hidden />

      <p className="para">
        <b>Every cake tells a sweet story.</b>
        Baked to order in Nugegoda and delivered across Colombo. Pick a cake, add your message, and pay when it
        reaches your door.
      </p>

      <div className="stage">
        <div className="bloom" aria-hidden />
        <div ref={frame} className="frame">
          <div className="w w1" aria-hidden>
            <i>Cake</i>
          </div>
          <div className="prods">
            {slides.map((s, i) => {
              const next = slides[(i + 1) % N];
              return (
                <div key={s.slug} className="contents">
                  <div className={`cake small s${i} ${i === 0 ? "on" : ""}`} role="img" aria-label={`Up next: ${next.cake.name}`}>
                    <img className="spin" src={`/hero/${next.img}-sm.webp`} alt="" draggable={false} style={{ animationDirection: "reverse" }} />
                  </div>
                  <div className={`cake big s${i} ${i === 0 ? "on" : ""}`} role="img" aria-label={s.cake.name}>
                    <img className="spin" src={`/hero/${s.img}.webp`} alt="" draggable={false} />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="w w2" aria-hidden>
            <i>Kavi</i>
          </div>
        </div>
      </div>
      <h1 className="sr-only">CakeKavi: birthday, wedding and custom cakes in Colombo</h1>

      <div className="count">
        <button type="button" className="arrow" aria-label="Previous cake" onClick={() => go(-1)}>
          <ArrowIcon dir="left" />
        </button>
        <span>
          {String(index + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
        </span>
        <button type="button" className="arrow" aria-label="Next cake" onClick={() => go(1)}>
          <ArrowIcon />
        </button>
      </div>

      <div className="lower">
        <div className="info" ref={info} aria-live="polite">
          <h2 className="name">
            <Link href={`/cakes/${slide.cake.slug}`}>{slide.cake.name}</Link>
          </h2>
          <p className="spec">{slide.cake.flavour}</p>
          <div className="pills">
            {slide.cake.tags.slice(0, 2).map((t) => (
              <span key={t} className="pill">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="buy">
          <div className="price" ref={priceRef}>
            <small>{size.label}</small>
            <span>{rupees(size.price)}</span>
          </div>
          <div className="step" onPointerDown={hold}>
            <button
              type="button"
              className="sb"
              aria-label="Smaller cake"
              disabled={sizeIdx === 0}
              onClick={() => setSizeIdx((s) => Math.max(0, s - 1))}
            >
              <MinusIcon />
            </button>
            <span className="qty" aria-live="polite">
              {size.label.replace(" kg", "kg")}
            </span>
            <button
              type="button"
              className="sb"
              aria-label="Bigger cake"
              disabled={sizeIdx >= slide.cake.sizes.length - 1}
              onClick={() => setSizeIdx((s) => Math.min(slide.cake.sizes.length - 1, s + 1))}
            >
              <PlusIcon />
            </button>
          </div>
          <button
            type="button"
            className="cta"
            onClick={() => {
              hold();
              add({ slug: slide.cake.slug, size: size.label, flavour: slide.cake.flavours[0], message: "", extras: [] });
            }}
          >
            <BagIcon className="h-[1.2em] w-[1.2em]" /> Add to basket
          </button>
        </div>
      </div>

      <div className="dots" role="tablist" aria-label="Choose a cake">
        {slides.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            role="tab"
            aria-label={s.cake.name}
            aria-current={i === index}
            aria-selected={i === index}
            onClick={() => i !== cur.current && go(i > cur.current ? 1 : -1, i)}
          />
        ))}
      </div>
    </section>
  );
}
