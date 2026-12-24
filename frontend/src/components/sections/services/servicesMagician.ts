import type { LottiePlayer } from "lottie-web";

/**
 * Runs the Services hero magician: the Lottie character plus the gear, underline
 * and sparkles. The chart and code are CSS, switched by `data-magic` on the
 * section. Based on the designer's services.js. Every listener and timer stops
 * when `signal` aborts.
 *
 * Character frames (30 fps): 0–149 welcome, 150–389 idle loop,
 * 390–449 digital marketing, 450–509 AI video, 510–569 technology, 570–629 hat tip.
 */
export function mountMagician(
  root: HTMLElement,
  data: unknown,
  lottie: LottiePlayer,
  signal: AbortSignal,
) {
  const $ = <T extends Element = SVGElement>(selector: string) =>
    root.querySelector(selector) as T;
  const all = <T extends Element = SVGElement>(selector: string) => [
    ...root.querySelectorAll<T>(selector),
  ];
  const clamp = (x: number) => Math.max(0, Math.min(1, x));
  const ease = (x: number) => {
    x = clamp(x);
    return x * x * (3 - 2 * x);
  };

  const actor = $<HTMLElement>("[data-mg-actor]");
  const movie = lottie.loadAnimation({
    container: actor,
    renderer: "svg",
    autoplay: false,
    loop: false,
    animationData: data,
  });
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ready = false;
  let hold = motion.matches;
  let f = hold ? 150 : 0;
  let last = 0;
  let iris: SVGGraphicsElement | null = null;
  let tip: SVGGraphicsElement | null = null;
  let px = 0;
  let py = 0;
  let look = false;
  let ix = 404;
  let iy = 318;
  let request = -1;
  let active = -1;
  let age = 0;
  let dwell = 0;
  let idle = 0;
  let mode: "intro" | "idle" | "act" = "intro";
  let pointTime: ReturnType<typeof setTimeout> | undefined;
  let release = false;

  const fx = $<SVGSVGElement>("#mg-fx");
  const node = (tag: string, attrs: Record<string, string>) => {
    const n = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const key in attrs) n.setAttribute(key, attrs[key]);
    fx.append(n);
    return n;
  };
  const dust = Array.from({ length: 34 }, (_, i) =>
    node("path", {
      d: "M0 -12 Q1 -2 9 0 Q1 2 0 12 Q-1 2 -9 0 Q-1 -2 0 -12Z",
      fill: ["#fffce0", "#ffda46", "#e5ffa9"][i % 3],
    }),
  );
  const spark = (index: number, x: number, y: number, s: number, rot = 0) => {
    dust[index].setAttribute(
      "transform",
      `translate(${x} ${y}) rotate(${rot}) scale(${s})`,
    );
    dust[index].setAttribute("opacity", String(clamp(s * 2)));
  };

  const wandTip = () => {
    const from = tip?.getScreenCTM();
    const to = fx.getScreenCTM();
    if (!from || !to) return null;
    return new DOMPoint(0, -145)
      .matrixTransform(from)
      .matrixTransform(to.inverse());
  };

  const gear = $("#mg-gear");
  const hole = $("#mg-hole");
  const play = $("#mg-play");
  const line = $("#mg-line");
  const phrases = [0, 1, 2].map((i) => $<HTMLElement>(`[data-act="${i}"]`));

  function render(dt: number) {
    movie.goToAndStop(f, true);
    const intro = mode === "intro";
    const marketing = active === 0;
    const video = active === 1;
    const tech = active === 2;
    const pulse = (t: number, r = 44) =>
      ease((t - 3) / 9) * (1 - ease((t - r) / 10));
    const a = intro ? pulse(f - 30, 19) : marketing ? pulse(age) : 0;
    const b = intro ? pulse(f - 58, 31) : video ? pulse(age) : 0;
    const c = intro ? pulse(f - 84, 30) : tech ? pulse(age) : 0;
    const activeTime = intro ? f : age + dwell;
    const strike = intro
      ? ease((f - 66) / 23)
      : video
        ? ease((activeTime - 8) / 32)
        : 0;
    const draw = intro
      ? ease((f - 91) / 22)
      : tech
        ? ease((activeTime - 8) / 20)
        : 1;
    gear.setAttribute("transform", `rotate(${360 * strike})`);
    hole.setAttribute("r", String(12 + b * 8));
    play.setAttribute("opacity", String(b));
    play.setAttribute("transform", `scale(${b * 0.85})`);
    line.style.strokeDashoffset = String(1 - draw);
    const magic = [a, b, c][active] > 0.25 ? String(active) : "";
    if (root.dataset.magic !== magic) root.dataset.magic = magic;
    const start = f < 150 && intro ? ease((f - 6) / 5) : 1;
    actor.style.opacity = String(start);
    phrases.forEach((phrase, i) =>
      phrase.classList.toggle("is-active", [a, b, c][i] > 0.25),
    );

    let aimX = 404;
    let aimY = 318;
    const face = iris?.parentNode?.parentNode as SVGGraphicsElement | null;
    const faceMatrix = look && face ? face.getScreenCTM() : null;
    if (
      faceMatrix &&
      Math.abs(faceMatrix.a * faceMatrix.d - faceMatrix.b * faceMatrix.c) > 1e-10
    ) {
      const p = new DOMPoint(px, py).matrixTransform(faceMatrix.inverse());
      const dx = p.x - 401;
      const dy = p.y - 322;
      const dist = Math.hypot(dx, dy, 400);
      aimX = 402 + (27 * dx) / dist;
      aimY = 322 + (20 * dy) / dist;
    }
    const w = Math.max(a, b, c);
    aimX = aimX * (1 - w) + w * (a > 0.1 ? 382 : b > 0.1 ? 404 : 385);
    aimY = aimY * (1 - w) + w * (a > 0.1 ? 304 : 339);
    ix += (aimX - ix) * (1 - Math.exp(-dt * 0.43));
    iy += (aimY - iy) * (1 - Math.exp(-dt * 0.43));
    if (iris) iris.style.transform = `translate(${ix}px, ${iy}px)`;

    for (const s of dust) s.setAttribute("opacity", "0");
    const p = w < 0.01 ? null : wandTip();
    if (!p) return;
    spark(0, p.x, p.y, w * (0.8 + 0.22 * Math.sin(activeTime * 0.64)), activeTime * 2);

    const part = [a, b, c].indexOf(w);
    const home = fx.getBoundingClientRect();
    const box = phrases[part].getBoundingClientRect();
    const left = box.left - home.left;
    const top = box.top - home.top;
    if (part === 1) {
      // Sparkles circle the gear.
      const g = hole.getBoundingClientRect();
      const x = g.left + g.width / 2 - home.left;
      const y = g.top + g.height / 2 - home.top;
      const size = parseFloat(getComputedStyle(phrases[1]).fontSize);
      for (let i = 0; i < 9; i++) {
        const r = activeTime * 0.023 + i * 0.7;
        const d = size * (0.52 + 0.06 * Math.sin(activeTime * 0.22 + i));
        spark(
          1 + i,
          x + Math.cos(r) * d,
          y + Math.sin(r) * d,
          w * (0.36 + 0.25 * Math.sin(i * 5 + activeTime * 0.32)),
          i * 13,
        );
      }
      return;
    }
    // Twinkles along the top and bottom of the words.
    for (let i = 0; i < 18; i++) {
      const t = (activeTime * 0.034 + i * 0.369) % 1;
      const along = (i + 0.5) / 18;
      spark(
        1 + i,
        left + along * box.width,
        top + (i % 2 ? box.height * 0.94 : box.height * 0.08) + 8 * (0.5 - t),
        w * Math.sin(t * Math.PI) * (0.4 + 0.45 * Number(i % 3 === 1)),
        t * 49,
      );
    }
    // A trail from the wand to the words.
    const x = left + box.width * 0.4;
    const y = top + box.height * 0.3;
    for (let i = 0; i < 12; i++) {
      const t = (i / 12 + activeTime * 0.038) % 1;
      spark(
        20 + i,
        p.x + (x - p.x) * t,
        p.y + (y - p.y) * t - 20 * Math.sin(Math.PI * t) + Math.sin(i * 9) * 5,
        0.55 * Math.sin(Math.PI * t) * w,
        i * 40,
      );
    }
  }

  function pause(value: boolean) {
    hold = value;
    last = performance.now();
  }

  function cast(n: number, tap = false) {
    if (hold && !motion.matches) return;
    if (hold) pause(false);
    request = n;
    release = false;
    clearTimeout(pointTime);
    if (tap) {
      pointTime = setTimeout(() => {
        if (request === n) {
          request = -1;
          look = false;
        }
      }, 2200);
    }
  }
  for (const el of all<HTMLElement>("[data-act]")) {
    const n = Number(el.dataset.act);
    el.addEventListener("pointerenter", (e) => {
      if (e.pointerType === "mouse") cast(n);
    }, { signal });
    el.addEventListener("pointerleave", (e) => {
      if (e.pointerType === "mouse" && request === n) request = -1;
    }, { signal });
    el.addEventListener("click", (e) => {
      if (active === n && age >= 26) {
        age = 0;
        dwell = 0;
      }
      cast(n, (e as PointerEvent).pointerType !== "mouse" || n === 3);
    }, { signal });
    el.addEventListener("focus", () => {
      if (el.matches(":focus-visible")) cast(n);
    }, { signal });
    el.addEventListener("blur", () => {
      if (request === n) request = -1;
    }, { signal });
  }

  window.addEventListener("pointermove", (e) => {
    px = e.clientX;
    py = e.clientY;
    look = e.pointerType === "mouse";
  }, { passive: true, signal });
  document.documentElement.addEventListener("pointerleave", () => {
    look = false;
    request = -1;
  }, { signal });
  window.addEventListener("blur", () => {
    request = -1;
    look = false;
  }, { signal });
  motion.addEventListener("change", (e) => {
    if (!e.matches) return;
    mode = "idle";
    request = active = -1;
    f = 150;
    pause(true);
    if (ready) render(0);
  }, { signal });

  function begin(n: number) {
    active = n;
    mode = "act";
    age = 0;
    dwell = 0;
    release = false;
  }

  let raf = 0;
  let visible = false;
  function loop(t: number) {
    if (signal.aborted || !visible) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(2.5, Math.max(0, (t - last) * 0.03));
    last = t;
    if (hold || document.hidden) return;
    if (mode === "intro") {
      f += dt;
      if (f >= 150 || (request >= 0 && f >= 22)) {
        mode = "idle";
        f = 150;
      }
    }
    if (mode === "idle") {
      if (request >= 0) begin(request);
      else {
        idle = (idle + dt) % 240;
        f = 150 + idle;
      }
    }
    if (mode === "act") {
      if (active === 3) {
        age += dt * (request !== 3 && request >= 0 ? 3 : 1);
        if (age > 46 && request === 3) request = -1;
      } else if (release || age >= 42) {
        release = true;
        age += dt * (request >= 0 ? 2 : 1.2);
      } else if (request !== active && age >= (request >= 0 ? 8 : 17)) {
        release = true;
        age = 42;
      } else if (age >= 37) dwell += dt;
      else age += dt;
      f = 390 + active * 60 + Math.min(59, age);
      if (age >= 55) {
        active = -1;
        mode = "idle";
        f = 150;
        idle = 0;
        if (motion.matches && request < 0) pause(true);
      }
    }
    render(dt);
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (signal.aborted) return;
    visible = entry.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  });

  function start() {
    if (signal.aborted || ready) return;
    ready = true;
    movie.goToAndStop(f, true);
    tip = actor.querySelector<SVGGraphicsElement>("#wand-tip");
    iris = actor.querySelector<SVGGraphicsElement>("#pupil");
    if (hold) mode = "idle";
    pause(hold);
    render(1);
    observer.observe(root);
  }
  movie.addEventListener("DOMLoaded", start);
  if (movie.isLoaded) start();

  signal.addEventListener(
    "abort",
    () => {
      observer.disconnect();
      clearTimeout(pointTime);
      cancelAnimationFrame(raf);
      movie.destroy();
    },
    { once: true },
  );
}
