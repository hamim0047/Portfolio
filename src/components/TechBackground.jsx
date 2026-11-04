import { useEffect, useRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import {
  SiPython,
  SiC,
  SiCplusplus,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiGithub,
  SiGit,
  SiMysql,
  SiLinux,
  SiTypescript,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";
import { FaCode, FaTerminal, FaBrain } from "react-icons/fa6";

const TECHNOLOGIES = [
  SiPython,
  SiC,
  SiCplusplus,
  FaJava,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNodedotjs,
  SiGithub,
  SiGit,
  SiMysql,
  SiLinux,
  FaCode,
  FaTerminal,
  FaBrain,
];

const random = (min, max) => min + Math.random() * (max - min);

const randomItem = (array) => array[Math.floor(Math.random() * array.length)];

function createSprite(draw, width, height) {
  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");

  if (ctx) draw(ctx);

  return canvas;
}

/* Original-size subtle binary trail */
function createBinarySprite(color) {
  const length = Math.floor(random(6, 12));
  const step = 18;

  return createSprite(
    (ctx) => {
      ctx.textAlign = "center";
      ctx.font = "600 12px ui-monospace, Consolas, monospace";

      for (let i = 0; i < length; i++) {
        const alpha = 0.28 - (i / length) * 0.24;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;

        ctx.fillText(Math.random() > 0.5 ? "1" : "0", 14, 18 + i * step);
      }

      ctx.globalAlpha = 1;
    },
    28,
    (length + 1) * step,
  );
}

/*
 * Render real programming-language icons
 * into small 50x50 canvas sprites.
 */
async function createIconSprite(Icon, color) {
  let svg = renderToStaticMarkup(<Icon size={28} color={color} />);

  // Give the SVG a stable, explicit color when
  // it is drawn as an independent image.
  svg = svg.replace(/currentColor/g, color);

  const blob = new Blob([svg], {
    type: "image/svg+xml;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    return createSprite(
      (ctx) => {
        // Original subtle rounded tile
        ctx.strokeStyle = color;
        ctx.globalAlpha = 0.22;
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.roundRect(2, 2, 46, 46, 10);
        ctx.stroke();

        // Original icon size: 28px
        ctx.globalAlpha = 0.42;

        ctx.drawImage(image, 11, 11, 28, 28);

        ctx.globalAlpha = 1;
      },
      50,
      50,
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function TechBackground({ theme = "dark" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    const ctx = canvas?.getContext("2d", {
      alpha: true,
      desynchronized: true,
    });

    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let rafId = 0;
    let resizeId = 0;
    let active = false;
    let disposed = false;
    let lastDraw = 0;
    let generation = 0;

    let streams = [];
    let floats = [];

    const targetFrame = 1000 / 30;

    const lightMode = theme === "light";

    const binaryColor = lightMode ? "#123D78" : "#26DC9E";

    const iconColor = lightMode ? "#173F80" : "#7EFFCF";

    const binarySprites = Array.from({ length: 18 }, () =>
      createBinarySprite(binaryColor),
    );

    let iconSprites = [];

    function render(dt) {
      ctx.clearRect(0, 0, width, height);

      // Subtle falling binary streams
      for (const trail of streams) {
        const { sprite } = trail;

        ctx.drawImage(sprite, trail.x, trail.y - sprite.height);

        trail.y += trail.speed * dt;

        if (trail.y - sprite.height > height) {
          trail.y = random(-130, 0);
          trail.x = random(0, width);
        }
      }

      // Floating programming-language icons
      for (const item of floats) {
        const { sprite } = item;

        ctx.drawImage(sprite, item.x, item.y);

        item.y -= item.speed * dt;
        item.x += item.drift * dt;

        if (item.y < -sprite.height - 10) {
          item.y = height + random(10, 100);

          item.x = random(0, width);
        }

        if (item.x > width + 110) {
          item.x = -sprite.width;
        }

        if (item.x < -sprite.width - 110) {
          item.x = width;
        }
      }
    }

    function frame(timestamp) {
      if (!active) return;

      rafId = requestAnimationFrame(frame);

      const elapsed = timestamp - lastDraw;

      if (elapsed < targetFrame) return;

      const dt = lastDraw ? Math.min(elapsed, 65) / 1000 : 0;

      lastDraw = timestamp;

      render(dt);
    }

    function stop() {
      active = false;
      cancelAnimationFrame(rafId);
    }

    function start() {
      if (active || document.hidden || reducedMotion.matches || disposed) {
        return;
      }

      active = true;
      lastDraw = 0;

      rafId = requestAnimationFrame(frame);
    }

    function createScene() {
      stop();

      width = window.innerWidth;
      height = window.innerHeight;

      // Same low-resolution rendering as before
      const resolution = Math.min(window.devicePixelRatio || 1, 1) * 0.72;

      canvas.width = Math.max(1, Math.round(width * resolution));

      canvas.height = Math.max(1, Math.round(height * resolution));

      ctx.setTransform(resolution, 0, 0, resolution, 0, 0);

      const mobile = width < 760;

      const binaryCount = mobile ? 10 : Math.min(28, Math.round(width / 52));

      // Include every technology at least once.
      // Keeping the sprites small preserves the
      // original understated background style.
      const iconCount = mobile
        ? iconSprites.length
        : Math.max(iconSprites.length, 20);

      streams = Array.from({ length: binaryCount }, () => ({
        x: random(0, width),
        y: random(-height, height),
        speed: random(26, 67),
        sprite: randomItem(binarySprites),
      }));

      floats = iconSprites.length
        ? Array.from({ length: iconCount }, (_, index) => ({
            x: random(0, width),
            y: random(0, height),
            speed: random(9, 24),
            drift: random(-4, 4),
            sprite: iconSprites[index % iconSprites.length],
          }))
        : [];

      render(0);
      start();
    }

    function onResize() {
      clearTimeout(resizeId);

      resizeId = setTimeout(createScene, 160);
    }

    function onVisibility() {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    }

    function onMotionChange() {
      if (reducedMotion.matches) {
        stop();
      } else {
        start();
      }
    }

    window.addEventListener("resize", onResize, { passive: true });

    document.addEventListener("visibilitychange", onVisibility);

    reducedMotion.addEventListener("change", onMotionChange);

    // Show binary rain immediately.
    createScene();

    const currentGeneration = ++generation;

    Promise.allSettled(
      TECHNOLOGIES.map((Icon) => createIconSprite(Icon, iconColor)),
    ).then((results) => {
      if (disposed || generation !== currentGeneration) return;

      iconSprites = results
        .filter((result) => result.status === "fulfilled")
        .map((result) => result.value);

      createScene();
    });

    return () => {
      disposed = true;
      generation++;

      stop();
      clearTimeout(resizeId);

      window.removeEventListener("resize", onResize);

      document.removeEventListener("visibilitychange", onVisibility);

      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, [theme]);

  return <canvas id="tech-background" ref={canvasRef} aria-hidden="true" />;
}
