import React, { useEffect, useRef, useState } from 'react';

/**
 * ParticleHeroCanvas - An ultra-elegant, quiet celestial digital arts canvas.
 * Avoids busy clutter: draws a highly sophisticated flow of slow-breathing golden
 * stardust particles, fine geometric light orbits (Mandalas), and smooth, interactive mouse gravity.
 */
export default function ParticleHeroCanvas() {
  const canvasRef = useRef(null);
  const elementsRef = useRef([]);
  const mandalasRef = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0, active: false });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let w = window.innerWidth;
    let h = 550; // default height for Hero area
    
    // Set responsive height
    if (w < 640) h = 420;
    else if (w < 1024) h = 480;

    canvas.width = w;
    canvas.height = h;
    setDimensions({ width: w, height: h });

    // Initialize ultra-premium, low-density elements
    const initElements = () => {
      // Quiet flow of premium gold stardust (Reduced to 16 for elegance)
      elementsRef.current = Array.from({ length: 16 }).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -Math.random() * 0.15 - 0.04,
        size: Math.random() * 2.0 + 0.6,
        color: Math.random() > 0.5 ? '#F4C95D' : '#FF9F1C', // Gold & Soft Orange
        alpha: Math.random() * 0.3 + 0.1,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: Math.random() * 0.005 + 0.002,
        orbitRadius: Math.random() * 80 + 40,
        orbitAngle: Math.random() * Math.PI * 2,
        orbitSpeed: (Math.random() - 0.5) * 0.005,
      }));

      // Luxurious, slow-rotating fine-line ornamental Mandalas
      mandalasRef.current = [
        { x: w * 0.15, y: h * 0.35, radius: Math.min(w * 0.1, 85), angle: 0, speed: 0.0004, opacity: 0.14 },
        { x: w * 0.85, y: h * 0.45, radius: Math.min(w * 0.12, 100), angle: Math.PI / 4, speed: -0.0003, opacity: 0.16 },
      ];
    };

    initElements();

    // Mouse tracking
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      mouseRef.current.tx = mx;
      mouseRef.current.ty = my;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    canvas.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      const nw = window.innerWidth;
      let nh = 550;
      if (nw < 640) nh = 420;
      else if (nw < 1024) nh = 480;

      canvas.width = nw;
      canvas.height = nh;
      w = nw;
      h = nh;
      setDimensions({ width: nw, height: nh });
      initElements();
    };

    window.addEventListener('resize', handleResize, { passive: true });

    // Helper to draw a luxury geometric outline mandala (Rangoli art)
    const drawGeometricMandala = (cx, cy, r, angle, opacity) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.globalAlpha = opacity;
      ctx.strokeStyle = '#F4C95D';
      ctx.lineWidth = 0.8;

      // Outer thin ring
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();

      // Middle dashed ring
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.85, 0, Math.PI * 2);
      ctx.setLineDash([2, 5]);
      ctx.stroke();
      ctx.setLineDash([]);

      // Inner elegant petals
      const petals = 12;
      for (let i = 0; i < petals; i++) {
        const sa = (i * Math.PI * 2) / petals;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        // Draw elegant teardrop loops
        ctx.bezierCurveTo(
          Math.cos(sa - 0.2) * r * 0.6, Math.sin(sa - 0.2) * r * 0.6,
          Math.cos(sa + 0.2) * r * 0.6, Math.sin(sa + 0.2) * r * 0.6,
          Math.cos(sa) * r * 0.8, Math.sin(sa) * r * 0.8
        );
        ctx.stroke();

        // Accent micro dots on the periphery tips
        ctx.fillStyle = '#FF9F1C';
        ctx.beginPath();
        ctx.arc(Math.cos(sa) * r * 0.92, Math.sin(sa) * r * 0.92, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Small center golden star core
      ctx.fillStyle = '#F4C95D';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const sa = (i * Math.PI * 2) / 8;
        const rad = i % 2 === 0 ? r * 0.22 : r * 0.1;
        ctx.lineTo(Math.cos(sa) * rad, Math.sin(sa) * rad);
      }
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    // Main render loop
    const render = () => {
      ctx.clearRect(0, 0, w, h);

      // Smooth mouse interpolation logic
      if (mouseRef.current.active) {
        mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.05;
        mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.05;
      }

      const mxValue = mouseRef.current.x;
      const myValue = mouseRef.current.y;
      const mouseActive = mouseRef.current.active;

      // 1. Draw slow-spinning Mandalas
      mandalasRef.current.forEach((m) => {
        m.angle += m.speed;
        drawGeometricMandala(m.x, m.y, m.radius, m.angle, m.opacity);
      });

      // 2. Draw luxury stardust particles with fluid mouse gravitation magnetic pull
      elementsRef.current.forEach((p) => {
        p.y += p.vy;
        p.x += p.vx;
        p.phase += p.phaseSpeed;

        // Warp bounds
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;

        let renderX = p.x;
        let renderY = p.y;

        // Elegant mouse gravitational attraction
        if (mouseActive) {
          const dx = p.x - mxValue;
          const dy = p.y - myValue;
          const distSq = dx * dx + dy * dy;
          if (distSq < 22500) { // 150px range
            const dist = Math.sqrt(distSq);
            // Slowly swing into orbital attraction alignment
            p.orbitAngle += p.orbitSpeed;
            const easeFactor = (1 - dist / 150) * 0.45;
            renderX = p.x * (1 - easeFactor) + (mxValue + Math.cos(p.orbitAngle) * p.orbitRadius) * easeFactor;
            renderY = p.y * (1 - easeFactor) + (myValue + Math.sin(p.orbitAngle) * p.orbitRadius) * easeFactor;

            // Connective trace links
            ctx.strokeStyle = '#F4C95D';
            ctx.globalAlpha = 0.015 * (1 - dist / 150);
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(renderX, renderY);
            ctx.lineTo(mxValue, myValue);
            ctx.stroke();
          }
        }

        // Draw stardust halo particle
        ctx.beginPath();
        ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        // Natural gentle shimmering glow based on phase
        ctx.globalAlpha = p.alpha * (0.6 + Math.sin(p.phase) * 0.4);
        ctx.fill();
        
        // Micro glow halos around larger gold grains
        if (p.size > 1.8) {
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size * 2, 0, Math.PI * 2);
          ctx.fillStyle = '#F4C95D';
          ctx.globalAlpha = p.alpha * 0.15;
          ctx.fill();
        }
      });

      // 3. Luxurious bottom ambient ribbon (Silk-like elegant waving)
      ctx.save();
      const time = Date.now() * 0.0006;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 24) {
        const waveY = h - 25 + Math.sin(x * 0.003 + time) * 12 + Math.cos(x * 0.0015 - time * 0.5) * 6;
        ctx.lineTo(x, waveY);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = 'rgba(244, 201, 93, 0.035)'; // Sleekest premium minimal gold drape
      ctx.fill();
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none select-none z-0"
      style={{ mixBlendMode: 'screen', opacity: 0.8 }}
      aria-hidden="true"
    />
  );
}
