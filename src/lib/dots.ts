/**
 * Draws a picture as a grid of small squares. They fly away from the pointer, change color and spring back.
 * The colors come from the styles: --dot and --dot-far for plain parts, --mark and --mark-far for colored ones.
 */
type Dot = {
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  mark: 0 | 1;
};

/** Room around the picture, so a dot on its way out is not cut off. Same as the canvas in footer.css. */
const ROOM = 48;
/** How many colors there are between resting and far away. */
const SHADES = 8;
/** One step of the movement, in milliseconds. Every screen gets the same speed, fast or slow. */
const STEP = 1000 / 120;
const AWAY = -9999;

/** Runs until the signal says stop. "still" draws the picture once, without any movement. */
export async function dots(box: HTMLElement, src: string, still: boolean, signal: AbortSignal) {
  const canvas = box.querySelector("canvas")!;
  const g = canvas.getContext("2d")!;
  const picture = new Image();
  picture.src = src;
  await picture.decode();
  if (signal.aborted) return;

  const colors = [shades(box, "--dot"), shades(box, "--mark")];
  const pointer = { x: AWAY, y: AWAY };
  let all: Dot[] = [];
  let width = 0;
  let size = 0;
  let frame = 0;
  let last = 0;
  let seen = false;
  let arrived = still;

  /** Finds where the picture has ink, and puts a dot there. */
  function build() {
    width = box.clientWidth;
    const height = box.clientHeight;
    if (!width || !height) return;
    const sharp = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round((width + ROOM * 2) * sharp);
    canvas.height = Math.round((height + ROOM * 2) * sharp);
    g.setTransform(sharp, 0, 0, sharp, ROOM * sharp, ROOM * sharp);

    const gap = width < 500 ? 2 : width < 900 ? 3 : 4;
    size = gap * 0.58;
    const ink = read(picture, width, height);
    all = [];
    for (let y = 0; y < height; y += gap) {
      for (let x = 0; x < width; x += gap) {
        const mark = ink(x, y);
        if (mark === null) continue;
        // The first time, they come together from close by.
        const angle = Math.random() * Math.PI * 2;
        const far = arrived ? 0 : 10 + Math.random() * 46;
        const from = { x: x + Math.cos(angle) * far, y: y + Math.sin(angle) * far };
        all.push({ homeX: x, homeY: y, ...from, vx: 0, vy: 0, mark });
      }
    }
    draw();
  }

  /** Moves every dot one step. Says whether anything still moves. */
  function move() {
    const reach = width < 600 ? 46 : 105;
    let moving = false;
    for (const dot of all) {
      const dx = dot.x - pointer.x;
      const dy = dot.y - pointer.y;
      const far = Math.hypot(dx, dy) || 1;
      if (far < reach) {
        // Away from the pointer, with a twist.
        const push = (1 - far / reach) / far;
        dot.vx += (2.2 * dx - 1.7 * dy) * push;
        dot.vy += (2.2 * dy + 1.7 * dx) * push;
      }
      dot.vx = (dot.vx + (dot.homeX - dot.x) * 0.06) * 0.82;
      dot.vy = (dot.vy + (dot.homeY - dot.y) * 0.06) * 0.82;
      dot.x += dot.vx;
      dot.y += dot.vy;
      const off = Math.abs(dot.x - dot.homeX) + Math.abs(dot.y - dot.homeY);
      if (off + Math.abs(dot.vx) + Math.abs(dot.vy) > 0.1) moving = true;
      else {
        dot.x = dot.homeX;
        dot.y = dot.homeY;
        dot.vx = dot.vy = 0;
      }
    }
    return moving;
  }

  function draw() {
    g.clearRect(-ROOM, -ROOM, width + ROOM * 2, canvas.height);
    for (const dot of all) {
      const away = Math.min(1, Math.hypot(dot.x - dot.homeX, dot.y - dot.homeY) / 18);
      g.fillStyle = colors[dot.mark][Math.round(away * (SHADES - 1))];
      g.fillRect(dot.x, dot.y, size + away, size + away);
    }
  }

  function tick(now: number) {
    frame = 0;
    const steps = Math.min(4, Math.max(1, Math.round((now - last) / STEP)));
    last = now;
    let moving = false;
    for (let i = 0; i < steps; i++) moving = move();
    draw();
    if (moving || pointer.x !== AWAY) wake();
  }

  /** Runs only while it is on the screen and something moves. */
  function wake() {
    if (still || !seen || frame) return;
    frame = requestAnimationFrame(tick);
  }

  const onMove = (event: PointerEvent) => {
    const at = box.getBoundingClientRect();
    pointer.x = event.clientX - at.left;
    pointer.y = event.clientY - at.top;
    wake();
  };
  const onLeave = () => {
    pointer.x = pointer.y = AWAY;
  };
  const watch = new IntersectionObserver(
    ([entry]) => {
      seen = entry.isIntersecting;
      if (seen) arrived = true;
      wake();
    },
    { threshold: 0.2 },
  );
  const resize = new ResizeObserver(() => {
    if (box.clientWidth === width) return;
    build();
    wake();
  });

  build();
  watch.observe(box);
  resize.observe(box);
  box.addEventListener("pointermove", onMove, { signal });
  box.addEventListener("pointerdown", onMove, { signal });
  box.addEventListener("pointerleave", onLeave, { signal });
  box.addEventListener("pointercancel", onLeave, { signal });
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(frame);
    watch.disconnect();
    resize.disconnect();
  });
}

/** For any spot in the picture: null is empty, 0 is plain (black, grey or white), 1 has a color. */
function read(picture: HTMLImageElement, width: number, height: number) {
  const paper = document.createElement("canvas");
  paper.width = width;
  paper.height = height;
  const g = paper.getContext("2d", { willReadFrequently: true })!;
  // A hair thicker than the original, so its thinnest lines still get two dots.
  const thick = Math.max(0.5, width / 1000);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    g.drawImage(picture, Math.cos(angle) * thick, Math.sin(angle) * thick, width, height);
  }
  // The original on top, so parts that touch keep their own color.
  g.drawImage(picture, 0, 0, width, height);
  const { data } = g.getImageData(0, 0, width, height);
  return (x: number, y: number) => {
    const i = (y * width + x) * 4;
    if (data[i + 3] < 120) return null;
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    return Math.max(r, g, b) - Math.min(r, g, b) > 40 ? 1 : 0;
  };
}

/** The colors from a style and its "-far" version, as plain values that every canvas understands. */
function shades(box: HTMLElement, name: string) {
  const one = document.createElement("canvas");
  one.width = one.height = 1;
  const g = one.getContext("2d", { willReadFrequently: true })!;
  const probe = box.appendChild(document.createElement("i"));
  const list = Array.from({ length: SHADES }, (_, i) => {
    const part = (i / (SHADES - 1)) * 100;
    probe.style.color = `color-mix(in srgb, var(${name}-far) ${part}%, var(${name}))`;
    g.fillStyle = getComputedStyle(probe).color;
    g.fillRect(0, 0, 1, 1);
    const [r, green, b] = g.getImageData(0, 0, 1, 1).data;
    return `rgb(${r}, ${green}, ${b})`;
  });
  probe.remove();
  return list;
}
