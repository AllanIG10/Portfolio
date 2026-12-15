import { useEffect, useRef } from 'react';

export default function InteractiveSkyCanvas({
  heroRef,
  bgRef,
  spotlightRef,
  paused,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const heroEl = heroRef.current;
    if (!canvas || !heroEl) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let animId = 0;
    let lastMeteorAt = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      normX: 0,
      normY: 0,
      smoothX: 0,
      smoothY: 0,
      active: false,
    };

    const stars = [];
    const meteors = [];
    const bursts = [];

    const readAccentRgb = () => {
      const accent =
        getComputedStyle(heroEl).getPropertyValue('--accent').trim() || '#e54b4b';
      const temp = document.createElement('span');
      temp.style.color = accent;
      heroEl.appendChild(temp);
      const resolved = getComputedStyle(temp).color;
      temp.remove();
      const match = resolved.match(/\d+/g);
      if (match && match.length >= 3) {
        return `${match[0]}, ${match[1]}, ${match[2]}`;
      }
      return '229, 75, 75';
    };

    let accentRgb = readAccentRgb();

    const initStars = () => {
      stars.length = 0;
      const count = Math.min(95, Math.max(45, Math.floor((width * height) / 14500)));
      for (let i = 0; i < count; i += 1) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.18,
          vy: (Math.random() - 0.5) * 0.14 - 0.04,
          radius: Math.random() * 1.6 + 0.6,
          baseAlpha: Math.random() * 0.55 + 0.25,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: Math.random() * 0.025 + 0.01,
          depth: Math.random() * 0.8 + 0.4,
        });
      }
    };

    const resize = () => {
      const rect = heroEl.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const spawnMeteor = (originX, originY) => {
      const startX = originX ?? Math.random() * width * 0.75 + width * 0.1;
      const startY = originY ?? Math.random() * height * 0.38 + 20;
      const angle = (Math.PI / 180) * (20 + Math.random() * 22);
      const speed = 11 + Math.random() * 5;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 95 + Math.random() * 60,
        alpha: 1,
      });
    };

    const spawnBurst = (cx, cy) => {
      for (let i = 0; i < 14; i += 1) {
        const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.35;
        const speed = 1.1 + Math.random() * 2.4;
        bursts.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 1.8 + 0.8,
          alpha: 0.95,
        });
      }
    };

    const onPointerMove = (e) => {
      const rect = heroEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      pointer.x = x;
      pointer.y = y;
      pointer.normX = (x / rect.width - 0.5) * 2;
      pointer.normY = (y / rect.height - 0.5) * 2;
      pointer.active = true;

      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '1';
        spotlightRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.normX = 0;
      pointer.normY = 0;
      if (spotlightRef.current) {
        spotlightRef.current.style.opacity = '0';
      }
    };

    const onHeroClick = (e) => {
      if (paused || prefersReduced) return;
      if (e.target.closest('a, button')) return;
      const rect = heroEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      accentRgb = readAccentRgb();
      spawnBurst(x, y);
      spawnMeteor(x, y);
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth pointer parallax on background image
      if (bgRef.current && !paused && !prefersReduced) {
        pointer.smoothX += (pointer.normX - pointer.smoothX) * 0.06;
        pointer.smoothY += (pointer.normY - pointer.smoothY) * 0.06;
        const driftX = Math.sin(time * 0.00022) * 8;
        const driftY = Math.cos(time * 0.00018) * 6;
        const tx = -pointer.smoothX * 16 + driftX;
        const ty = -pointer.smoothY * 12 + driftY;
        bgRef.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(1.07)`;
      }

      // Periodically refresh accent color in case user changed theme swatch
      if (Math.floor(time / 500) !== Math.floor((time - 16) / 500)) {
        accentRgb = readAccentRgb();
      }

      // Draw twinkling stars & constellation lines near pointer
      const linkRadius = 150;
      const nearPointer = [];

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!paused && !prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += s.twinkleSpeed;
          if (s.x < -10) s.x = width + 10;
          if (s.x > width + 10) s.x = -10;
          if (s.y < -10) s.y = height + 10;
          if (s.y > height + 10) s.y = -10;
        }

        const parallaxX = pointer.smoothX * -12 * s.depth;
        const parallaxY = pointer.smoothY * -9 * s.depth;
        const sx = s.x + parallaxX;
        const sy = s.y + parallaxY;

        const twinkle = 0.55 + 0.45 * Math.sin(s.phase);
        let alpha = s.baseAlpha * twinkle;

        if (pointer.active && !paused && !prefersReduced) {
          const dx = sx - pointer.x;
          const dy = sy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkRadius) {
            const strength = 1 - dist / linkRadius;
            alpha = Math.min(1, alpha + strength * 0.6);
            nearPointer.push({ sx, sy, dist, strength });

            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${(strength * 0.48).toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Connect nearby stars within cursor halo into a mini constellation
      for (let i = 0; i < nearPointer.length; i += 1) {
        for (let j = i + 1; j < nearPointer.length; j += 1) {
          const a = nearPointer[i];
          const b = nearPointer[j];
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < 95) {
            const lineAlpha = (1 - d / 95) * Math.min(a.strength, b.strength) * 0.45;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      if (!paused && !prefersReduced) {
        // Ambient shooting star every ~5.5s
        if (time - lastMeteorAt > 5500) {
          lastMeteorAt = time;
          spawnMeteor();
        }

        // Render shooting stars
        for (let i = meteors.length - 1; i >= 0; i -= 1) {
          const m = meteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.alpha -= 0.022;

          if (m.alpha <= 0 || m.x > width + 150 || m.y > height + 150) {
            meteors.splice(i, 1);
            continue;
          }

          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.length;
          const tailY = m.y - (m.vy / mag) * m.length;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${m.alpha.toFixed(3)})`);
          grad.addColorStop(0.35, `rgba(${accentRgb}, ${(m.alpha * 0.7).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(m.x, m.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${m.alpha.toFixed(3)})`;
          ctx.fill();
        }

        // Render click stardust bursts
        for (let i = bursts.length - 1; i >= 0; i -= 1) {
          const b = bursts[i];
          b.x += b.vx;
          b.y += b.vy;
          b.vx *= 0.96;
          b.vy *= 0.96;
          b.alpha -= 0.025;

          if (b.alpha <= 0) {
            bursts.splice(i, 1);
            continue;
          }

          ctx.beginPath();
          ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accentRgb}, ${b.alpha.toFixed(3)})`;
          ctx.fill();
        }

        animId = requestAnimationFrame(drawFrame);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    heroEl.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', onPointerLeave);
    heroEl.addEventListener('click', onHeroClick);

    if (paused || prefersReduced) {
      drawFrame(0);
    } else {
      animId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      heroEl.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('pointerleave', onPointerLeave);
      heroEl.removeEventListener('click', onHeroClick);
    };
  }, [heroRef, bgRef, spotlightRef, paused]);

  return <canvas ref={canvasRef} className="hero-sky-canvas" aria-hidden="true" />;
}
