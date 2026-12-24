/**
 * Draws a night sky on a canvas. The stars twinkle and drift, lean with the pointer and light up near it.
 * Now and then one falls. A click on the sky makes the nearest ones fall, but not one on a link, a button
 * or something with data-ground, which stands in front of the sky.
 */
type Star = {
  /** Where it is, as a part of the width and the height. */
  x: number;
  y: number;
  size: number;
  light: number;
  /** Near stars are bigger and move more. */
  depth: number;
  pace: number;
  phase: number;
  /** When it fell. A new one fades in later. */
  fell: number;
};
type Falling = { x: number; y: number; vx: number; vy: number; age: number; life: number };

const MOST = 480;
/** One star for this many square pixels. */
const SPACE = 1700;
/** How far around the pointer the stars light up. */
const REACH = 150;
const TAIL = 14;
const between = (from: number, to: number) => from + Math.random() * (to - from);

type Sky = {
  all: Star[];
  /** Seconds of movement so far. It stands still while nobody looks. */
  time: number;
  /** Where the sky leans to: -1 to 1 from the middle. It follows the pointer slowly. */
  lean: { x: number; y: number };
};

/** Kept for as long as the canvas is there, so pausing holds the same sky. */
const skies = new WeakMap<HTMLCanvasElement, Sky>();

const newSky = (): Sky => ({
  time: 0,
  lean: { x: 0, y: 0 },
  all: Array.from({ length: MOST }, () => {
    const depth = Math.random() ** 3;
    return {
      x: Math.random(),
      // More of them high up, fewer near the clouds.
      y: Math.random() ** 1.4,
      size: 0.5 + depth * 1.1,
      light: between(0.35, 0.65) + depth * 0.35,
      depth: 0.35 + depth * 0.65,
      pace: between(0.7, 2.2),
      phase: between(0, Math.PI * 2),
      fell: -Infinity,
    };
  }),
});

export async function stars(canvas: HTMLCanvasElement, still: boolean, signal: AbortSignal) {
  const ground = canvas.parentElement!;
  const g = canvas.getContext("2d")!;
  const color = getComputedStyle(canvas).color;
  const halo = glow(color);
  const sky = skies.get(canvas) ?? newSky();
  skies.set(canvas, sky);
  const { all, lean } = sky;
  let falling: Falling[] = [];
  let pointer: { x: number; y: number } | null = null;
  let width = 0;
  let height = 0;
  let count = 0;
  let frame = 0;
  let last = 0;
  let seen = false;
  let next = sky.time + 1.2;

  function fit() {
    const sharp = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * sharp);
    canvas.height = Math.round(height * sharp);
    g.setTransform(sharp, 0, 0, sharp, 0, 0);
    count = Math.min(MOST, Math.round((width * height) / SPACE));
    draw();
  }

  /** Where a star is now. One that drifts out on one side comes back on the other. */
  function place(star: Star) {
    const room = width + 40;
    const x = star.x * room + sky.time * 5 * star.depth - lean.x * 26 * star.depth;
    return { x: (((x % room) + room) % room) - 20, y: star.y * height - lean.y * 14 * star.depth };
  }

  /** Nothing is cut off at the bottom: the light fades out towards it. */
  const fade = (y: number) => Math.max(0, Math.min(1, (height - y) / (height * 0.36)));

  function dot(x: number, y: number, size: number, light: number) {
    g.globalAlpha = Math.max(0, Math.min(1, light));
    g.beginPath();
    g.arc(x, y, size, 0, Math.PI * 2);
    g.fill();
  }

  /** A soft light around the bigger ones. */
  function shine(x: number, y: number, size: number, light: number) {
    g.globalAlpha = Math.max(0, Math.min(1, light));
    g.drawImage(halo, x - size, y - size, size * 2, size * 2);
  }

  function draw() {
    g.clearRect(0, 0, width, height);
    g.fillStyle = g.strokeStyle = color;
    g.lineCap = "round";
    for (const star of all.slice(0, count)) {
      const { x, y } = place(star);
      const twinkle = 0.72 + 0.28 * Math.sin(sky.time * star.pace + star.phase);
      const ago = sky.time - star.fell;
      const back = ago < 0 ? 1 : Math.min(1, Math.max(0, (ago - 2) / 1.5));
      const near = pointer ? Math.max(0, 1 - Math.hypot(x - pointer.x, y - pointer.y) / REACH) : 0;
      const light = (star.light * twinkle + near * 0.7) * back * fade(y);
      const size = star.size * (1 + near * 0.7);
      dot(x, y, size, light);
      if (size > 1) shine(x, y, size * 5, light * 0.55);
    }
    for (const one of falling) {
      if (one.age < 0) continue;
      const part = one.age / one.life;
      const light = Math.sin(Math.PI * Math.min(1, part + 0.12)) * fade(one.y);
      // The tail is a row of short lines that get thinner and darker.
      const long = Math.min(one.age, 0.2) / TAIL;
      for (let i = 0; i < TAIL; i++) {
        g.globalAlpha = Math.max(0, light * (1 - i / TAIL) ** 2);
        g.lineWidth = 2.2 * (1 - i / TAIL) + 0.2;
        g.beginPath();
        g.moveTo(one.x - one.vx * long * i, one.y - one.vy * long * i);
        g.lineTo(one.x - one.vx * long * (i + 1), one.y - one.vy * long * (i + 1));
        g.stroke();
      }
      dot(one.x, one.y, 1.7, light);
      shine(one.x, one.y, 13, light * 0.8);
    }
  }

  function fall(star: Star, side: number, wait = 0) {
    const { x, y } = place(star);
    const angle = between(0.3, 0.62);
    const speed = between(620, 880);
    const [vx, vy] = [Math.cos(angle) * speed * side, Math.sin(angle) * speed];
    star.fell = sky.time + wait;
    falling.push({ x, y, vx, vy, age: -wait, life: between(0.7, 1.1) });
  }
  /** Towards the wider side, so it can be seen for longer. */
  const side = (x: number) => (x > width / 2 ? -1 : 1);

  function tick(now: number) {
    frame = 0;
    // When only the twinkling is left, half the frames are enough.
    if (!falling.length && !pointer && now - last < 30) return wake();
    const step = Math.min(0.05, (now - last) / 1000);
    last = now;
    sky.time += step;
    const to = pointer
      ? { x: (pointer.x / width) * 2 - 1, y: (pointer.y / height) * 2 - 1 }
      : { x: 0, y: 0 };
    const follow = 1 - Math.exp(-step * 3);
    lean.x += (to.x - lean.x) * follow;
    lean.y += (to.y - lean.y) * follow;
    for (const one of falling) {
      one.age += step;
      if (one.age < 0) continue;
      one.x += one.vx * step;
      one.y += one.vy * step;
    }
    falling = falling.filter((one) => one.age < one.life);
    if (sky.time > next) {
      next = sky.time + between(2.4, 6);
      const high = all.slice(0, count).filter((star) => star.y < 0.45 && sky.time - star.fell > 4);
      const star = high[Math.floor(Math.random() * high.length)];
      if (star) fall(star, side(place(star).x));
    }
    draw();
    wake();
  }

  /** Runs only while it is on the screen. */
  function wake() {
    if (!still && seen && !frame) frame = requestAnimationFrame(tick);
  }

  const at = (event: MouseEvent) => {
    const box = canvas.getBoundingClientRect();
    return { x: event.clientX - box.left, y: event.clientY - box.top };
  };
  const onMove = (event: PointerEvent) => {
    pointer = event.pointerType === "mouse" ? at(event) : null;
  };
  const onLeave = () => {
    pointer = null;
  };
  const onClick = (event: MouseEvent) => {
    if ((event.target as Element).closest("a, button, [data-ground]")) return;
    const spot = at(event);
    const far = (star: Star) => {
      const { x, y } = place(star);
      return Math.hypot(x - spot.x, y - spot.y);
    };
    all
      .slice(0, count)
      .filter((star) => sky.time - star.fell > 3.5)
      .sort((a, b) => far(a) - far(b))
      .slice(0, 3)
      .forEach((star, i) => fall(star, side(spot.x), i * 0.12));
  };

  const watch = new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    last = performance.now();
    wake();
  });
  const resize = new ResizeObserver(fit);
  fit();
  resize.observe(canvas);
  if (still) {
    signal.addEventListener("abort", () => resize.disconnect());
    return;
  }
  watch.observe(canvas);
  ground.addEventListener("pointermove", onMove, { signal, passive: true });
  ground.addEventListener("pointerleave", onLeave, { signal });
  ground.addEventListener("click", onClick, { signal });
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    watch.disconnect();
    resize.disconnect();
  });
}

/** A round light that fades out to nothing at the edge. */
function glow(color: string) {
  const paper = document.createElement("canvas");
  paper.width = paper.height = 64;
  const g = paper.getContext("2d")!;
  g.fillStyle = color;
  g.fillRect(0, 0, 64, 64);
  const light = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  light.addColorStop(0, "rgb(0 0 0 / 0.7)");
  light.addColorStop(0.35, "rgb(0 0 0 / 0.18)");
  light.addColorStop(1, "rgb(0 0 0 / 0)");
  g.globalCompositeOperation = "destination-in";
  g.fillStyle = light;
  g.fillRect(0, 0, 64, 64);
  return paper;
}
