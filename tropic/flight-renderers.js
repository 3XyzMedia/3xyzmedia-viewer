/* Original Studio star flight and HYPERSPACE rendering routines. */
(() => {
  "use strict";
  function makeStars(w, h, countPercent, lowQuality) {
    const baseCount = Math.max(
      240,
      Math.min(1050, Math.floor((w * h) / (lowQuality ? 2300 : 1250))),
    );
    const count = Math.round((baseCount * countPercent) / 100);
    return Array.from({ length: count }, () => {
      const a = Math.random() * Math.PI * 2,
        z = 0.08 + Math.random() * 0.91;
      return { a, z, tw: Math.random() * 6.28, sz: Math.random() };
    });
  }
  function drawStars(ctx, stars, w, h, now, dt, flightSpeed) {
    const cx = w * 0.5,
      cy = h * 0.49,
      rx = w * 0.72,
      ry = h * 0.6;
    ctx.globalCompositeOperation = "lighter";
    for (const st of stars) {
      // Depth increases smoothly toward the viewer; no random jitter at the vanishing point.
      st.z += dt * (0.055 + 0.025 * st.sz) * flightSpeed;
      if (st.z >= 1) st.z = 0.05 + (st.z - 1);
      const k = st.z * st.z,
        rad = st.a;
      const x = cx + Math.cos(rad) * rx * k,
        y = cy + Math.sin(rad) * ry * k;
      const size = (0.12 + 2.0 * k) * (st.sz > 0.75 ? 1.2 : 0.76);
      const sparkle = 0.78 + 0.22 * Math.sin(now * 0.0026 + st.tw * 3.1);
      const alpha = Math.min(0.97, (0.15 + 0.82 * k) * sparkle);
      const palette = [
        "210,235,255",
        "255,224,185",
        "186,218,255",
        "220,193,255",
        "171,245,255",
        "255,203,219",
      ];
      const hue =
        palette[
          Math.min(palette.length - 1, Math.floor(st.sz * palette.length))
        ];
      ctx.fillStyle = `rgba(${hue},${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, 6.283185);
      ctx.fill();
      if (k > 0.59 && st.sz > 0.82) {
        ctx.strokeStyle = `rgba(${hue},${0.13 * sparkle * k})`;
        ctx.lineWidth = 0.65;
        const ray = 2.2 + size * 1.45;
        ctx.beginPath();
        ctx.moveTo(x - ray, y);
        ctx.lineTo(x + ray, y);
        ctx.moveTo(x, y - ray);
        ctx.lineTo(x, y + ray);
        ctx.stroke();
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }
  const rand = (a, b) => a + Math.random() * (b - a);
  function spawn(W, H, z0 = null) {
    const ang = rand(0, 6.2831853),
      distance = rand(0, Math.hypot(W, H) * 0.52);
    return {
      a: ang,
      r: z0 === null ? distance : z0,
      v: rand(0.55, 1.5),
      h: rand(180, 230),
      alpha: rand(0.5, 1),
      width: rand(0.45, 1.35),
    };
  }
  function drawSpace(ctx, stars, W, H, dt, count, speed, densityPercent) {
    const cx = W * 0.5,
      cy = H * 0.5,
      density = densityPercent / 100;
    const limit = Math.min(1200, count);
    const wanted = Math.round(limit * density);
    // Refill at center with gradual acceleration.
    if (stars.length < wanted) {
      const add = Math.min(
        wanted - stars.length,
        Math.max(2, Math.ceil(90 * dt * speed * density)),
      );
      for (let i = 0; i < add; i++) stars.push(spawn(W, H, rand(1, 18)));
    } else if (stars.length > wanted) stars.length = wanted;
    const maxr = Math.hypot(W, H) * 0.65;
    ctx.globalCompositeOperation = "lighter";
    for (const st of stars) {
      const prev = st.r;
      st.r += dt * (90 + st.r * 0.7) * speed * st.v;
      if (st.r > maxr) {
        Object.assign(st, spawn(W, H, rand(1, 8)));
        continue;
      }
      const x1 = cx + Math.cos(st.a) * prev,
        y1 = cy + Math.sin(st.a) * prev;
      const x2 = cx + Math.cos(st.a) * st.r,
        y2 = cy + Math.sin(st.a) * st.r;
      const shine = Math.min(1, st.r / Math.max(65, W * 0.35)) * 0.8 + 0.12;
      ctx.strokeStyle =
        "hsla(" + st.h + ",100%,78%," + shine * st.alpha * 0.8 + ")";
      ctx.lineWidth = st.width + shine * 0.45;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = "source-over";
  }
  window.xyzStudioFlights = { makeStars, drawStars, drawSpace };
})();
