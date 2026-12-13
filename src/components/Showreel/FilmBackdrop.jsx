import { useEffect, useRef } from 'react';

const ACCENT = '47, 84, 130';

/**
 * A quiet, slowly drifting network of points and lines behind the film,
 * like signals moving through a system. It pauses with the film, stays
 * still with reduced motion, and never draws over the scene content.
 */
export default function FilmBackdrop({ playing, reduced }) {
  const canvasRef = useRef(null);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return undefined;

    let width = 0;
    let height = 0;
    let points = [];
    let frameId = 0;
    let last = performance.now();

    const seed = () => {
      const count = Math.round(Math.min(70, Math.max(26, (width * height) / 26000)));
      points = Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 5 + Math.random() * 9; // px per second
        return { x: Math.random() * width, y: Math.random() * height, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: 1.1 + Math.random() * 1.4 };
      });
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      seed();
    };

    const draw = () => {
      const reach = Math.min(width, height) * 0.2;
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < points.length; i += 1) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j += 1) {
          const b = points[j];
          const distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < reach) {
            context.strokeStyle = `rgba(${ACCENT}, ${(1 - distance / reach) * 0.16})`;
            context.lineWidth = 1;
            context.beginPath();
            context.moveTo(a.x, a.y);
            context.lineTo(b.x, b.y);
            context.stroke();
          }
        }
      }
      points.forEach((point) => {
        context.fillStyle = `rgba(${ACCENT}, 0.32)`;
        context.beginPath();
        context.arc(point.x, point.y, point.r, 0, Math.PI * 2);
        context.fill();
      });
    };

    const tick = (now) => {
      const seconds = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (playingRef.current) {
        points.forEach((point) => {
          point.x += point.vx * seconds;
          point.y += point.vy * seconds;
          if (point.x < -20) point.x = width + 20;
          if (point.x > width + 20) point.x = -20;
          if (point.y < -20) point.y = height + 20;
          if (point.y > height + 20) point.y = -20;
        });
        draw();
      }
      frameId = requestAnimationFrame(tick);
    };

    const observer = new ResizeObserver(() => {
      resize();
      draw();
    });
    observer.observe(canvas);
    resize();
    draw();
    if (!reduced) frameId = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} />;
}
