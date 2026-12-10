'use client';

import { useEffect, useRef } from 'react';

type Stem = [x: number, y: number, angle: number, length: number];

type Branch = {
  x: number;
  y: number;
  angle: number;
  length: number;
  depth: number;
  startsAt: number;
};

type Stroke = {
  x: number;
  y: number;
  endX: number;
  endY: number;
  width: number;
  opacity: number;
  time: number;
};

const wideStems: Stem[] = [
  [0, 0.39, -27, 0.28],
  [1, 0.44, 203, 0.29],
  [0.17, 0, 64, 0.2],
  [0.83, 0, 116, 0.26],
];

const narrowStems: Stem[] = [
  [0, 0.25, -29, 0.37],
  [1, 0.45, 206, 0.37],
  [0.84, 0, 110, 0.25],
];

const forkPositions = [
  [0.2, 0.34, 0.49, 0.64, 0.77, 0.9],
  [0.31, 0.53, 0.73, 0.89],
  [0.44, 0.73],
  [0.65],
];

function createStrokes(width: number, height: number) {
  const stems = width < 640 ? narrowStems : wideStems;
  const size = Math.min(width, height, 1080);
  const fadeEnd = height * 0.55;
  const fadeLength = height * 0.09;
  const strokes: Stroke[] = [];

  // Keep the arrangement repeatable for a given viewport.
  let seed = 24719;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 0x100000000;
  }

  function grow({ x, y, angle, length, depth, startsAt }: Branch) {
    const sections = Math.max(4, Math.ceil(length / 6));
    const step = length / sections;
    const bend = (random() - 0.5) * 1.4;
    const bow = (random() - 0.5) * 0.76;
    const duration = 120 + length * 2.4;
    const forks = length >= 21 ? forkPositions[depth] ?? [] : [];
    const forkSections = forks.map((position) =>
      Math.round((position + (random() - 0.5) * 0.08) * sections)
    );
    let side = random() < 0.5 ? -1 : 1;

    for (let section = 1; section <= sections; section++) {
      const progress = section / sections;
      const time = startsAt + progress * duration;
      const distance = step * (0.8 + random() * 0.4);
      const heading =
        angle + bend * progress + bow * Math.sin(progress * Math.PI);
      const endX = x + Math.cos(heading) * distance;
      const endY = y + Math.sin(heading) * distance;
      const fade = Math.min(1, (fadeEnd - Math.max(y, endY)) / fadeLength);
      if (fade <= 0) return;

      strokes.push({
        x,
        y,
        endX,
        endY,
        width: 1.35 * (1 - progress * 0.5) * 0.8 ** depth,
        opacity: 0.55 * (1 - progress * 0.29) * 0.87 ** depth * fade,
        time,
      });

      x = endX;
      y = endY;
      if (forkSections.includes(section)) {
        grow({
          x,
          y,
          angle: heading + side * (0.27 + random() * 0.66),
          length: length * (0.77 - progress * 0.35) * (0.75 + random() * 0.5),
          depth: depth + 1,
          startsAt: time,
        });
        side *= -1;
      }
    }
  }

  stems.forEach(([x, y, angle, length], index) => {
    grow({
      x: x * width,
      y: y * height,
      angle: (angle * Math.PI) / 180,
      length: size * length,
      depth: 0,
      startsAt: index * 95,
    });
  });

  return strokes.sort((first, second) => first.time - second.time);
}

export function BranchTexture() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const theme = window.matchMedia('(prefers-color-scheme: dark)');
    let frame = 0;

    const paint = (animate: boolean) => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;

      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.strokeStyle = getComputedStyle(canvas).color;
      context.lineCap = 'round';

      const strokes = createStrokes(width, height);
      let index = 0;

      const drawThrough = (time: number) => {
        while (index < strokes.length && strokes[index].time <= time) {
          const { x, y, endX, endY, width, opacity } = strokes[index++];
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(endX, endY);
          context.lineWidth = width;
          context.globalAlpha = opacity;
          context.stroke();
        }
      };

      if (!animate) {
        drawThrough(Infinity);
        return;
      }

      let start: number | undefined;
      function tick(now: number) {
        start ??= now;
        drawThrough(now - start);
        if (index < strokes.length) frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    };

    function refresh() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => paint(false));
    }

    paint(!motion.matches);
    window.addEventListener('resize', refresh);
    motion.addEventListener('change', refresh);
    theme.addEventListener('change', refresh);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', refresh);
      motion.removeEventListener('change', refresh);
      theme.removeEventListener('change', refresh);
    };
  }, []);

  return <canvas aria-hidden="true" className="site-texture" ref={ref} />;
}
