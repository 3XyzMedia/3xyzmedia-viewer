export function createSalute(canvas) {
  const context = canvas.getContext("2d");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let frame = 0;
  let started = 0;
  let fireworks = [];

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const resolution = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    context?.setTransform(resolution, 0, 0, resolution, 0, 0);
  }
  function stopSalute() {
    cancelAnimationFrame(frame);
    frame = 0;
    fireworks = [];
    context?.clearRect(0, 0, width, height);
    canvas.hidden = true;
  }
  function drawSalute(now) {
    const elapsed = (now - started) / 1000;
    if (elapsed >= 3.8) {
      stopSalute();
      return;
    }
    const scale = Math.min(width, height);
    context.clearRect(0, 0, width, height);
    for (const firework of fireworks) {
      const t = elapsed - firework.delay;
      if (t < 0 || t > 1.66) continue;
      const x = firework.x * width;
      const y = firework.y * height;
      context.fillStyle = firework.color;
      for (const spark of firework.sparks) {
        const rise = reducedMotion.matches ? 0.24 : t;
        const radius = scale * spark.speed * (1 - Math.exp(-2.2 * rise));
        const gravity = reducedMotion.matches ? 0 : 0.055 * scale * t ** 2;
        const opacity = Math.max(0, 1 - t / spark.life);
        const px = x + spark.dx * radius;
        const py = y + spark.dy * radius + gravity;
        context.globalAlpha = opacity;
        context.beginPath();
        context.arc(px, py, spark.size, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.globalAlpha = 1;
    frame = requestAnimationFrame(drawSalute);
  }
  function startSalute({ambient=false,intensity=100}={}) {
    if (!context) return;
    stopSalute();
    canvas.hidden = false;
    resize();
    const make = (x, y, delay, color) => ({
      x, y, delay, color,
      sparks: Array.from({length: ambient ? Math.round(20+intensity*.36) : 56}, (_, i) => {
        const angle = i * 2.39996;
        return {dx: Math.cos(angle), dy: Math.sin(angle), speed: 0.065 + Math.random() * 0.095,
          life: 0.8 + Math.random() * 0.84, size: 0.8 + Math.random() * 1.1};
      }),
    });
    fireworks = ambient ? [make(Math.random()<.5?.24:.76,.27+Math.random()*.15,0,"#ffcf88")] : [
      make(0.26, 0.31, 0, "#ffcb79"),
      make(0.75, 0.28, 0.54, "#a9e3ff"),
      make(0.51, 0.19, 1.11, "#ffdb86"),
    ];
    started = performance.now();
    frame = requestAnimationFrame(drawSalute);
  }
  addEventListener("resize", () => { if (frame) resize(); });
  return {start:startSalute,stop:stopSalute};
}
