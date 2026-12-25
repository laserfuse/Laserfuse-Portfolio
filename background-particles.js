const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

let canvas;
let context;
let points = [];
let animationFrame = 0;
let lastFrame = 0;
let width = 0;
let height = 0;
let pixelRatio = 1;
let spacing = 44;
let columns = 0;

function getPointPhase(column, row) {
  const value = Math.sin(column * 12.9898 + row * 78.233) * 43758.5453;
  return (value - Math.floor(value)) * Math.PI * 2;
}

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  spacing = Math.max(18, Math.sqrt((width * height) / 4000));
  columns = Math.ceil(width / spacing) + 1;
  const rows = Math.ceil(height / spacing) + 1;
  points = Array.from({ length: columns * rows }, (_, index) => ({
    x: (index % columns) * spacing,
    y: Math.floor(index / columns) * spacing,
    column: index % columns,
    row: Math.floor(index / columns),
    phase: getPointPhase(index % columns, Math.floor(index / columns)),
  }));
}

function addConnection(paths, point, neighbor) {
  const phase = (point.phase + neighbor.phase) % (Math.PI * 2);
  const group = Math.floor((phase / (Math.PI * 2)) * paths.length);
  paths[group].moveTo(point.x, point.currentY);
  paths[group].lineTo(neighbor.x, neighbor.currentY);
}

function drawParticles(timestamp) {
  if (timestamp - lastFrame < 32) {
    animationFrame = window.requestAnimationFrame(drawParticles);
    return;
  }

  lastFrame = timestamp;
  context.clearRect(0, 0, width, height);

  const waveTime = (performance.timeOrigin + timestamp) * 0.0007;

  for (const point of points) {
    const wave =
      Math.sin(point.x * 0.008 + waveTime) * 8 +
      Math.sin(point.x * 0.004 + point.y * 0.01 - waveTime * 0.7) * 5;
    point.currentY = point.y + wave;
  }

  const paths = Array.from({ length: 6 }, () => new Path2D());
  for (const point of points) {
    const index = point.row * columns + point.column;
    if (point.column + 1 < columns) addConnection(paths, point, points[index + 1]);
    if (index + columns < points.length) addConnection(paths, point, points[index + columns]);
    if (point.column + 1 < columns && index + columns + 1 < points.length) {
      addConnection(paths, point, points[index + columns + 1]);
    }
    if (point.column > 0 && index + columns - 1 < points.length) {
      addConnection(paths, point, points[index + columns - 1]);
    }
  }

  context.lineWidth = 0.7;
  for (let index = 0; index < paths.length; index += 1) {
    const opacity =
      ((Math.sin(waveTime * 1.8 + (index * Math.PI * 2) / paths.length) + 1) / 2) * 0.06;
    if (opacity < 0.01) continue;
    context.strokeStyle = `rgba(0, 0, 0, ${opacity})`;
    context.stroke(paths[index]);
  }

  for (const point of points) {
    context.beginPath();
    context.arc(point.x, point.currentY, 0.7, 0, Math.PI * 2);
    context.fillStyle = "rgba(0, 0, 0, 0.2)";
    context.fill();
  }

  animationFrame = window.requestAnimationFrame(drawParticles);
}

function handleVisibilityChange() {
  if (document.hidden) {
    window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  } else if (canvas && !animationFrame) {
    animationFrame = window.requestAnimationFrame(drawParticles);
  }
}

function startAnimation() {
  if (canvas || motionPreference.matches) return;

  canvas = document.createElement("canvas");
  canvas.className = "ambient-background";
  canvas.setAttribute("aria-hidden", "true");
  context = canvas.getContext("2d");

  if (!context) {
    console.error("Could not initialize the site's animated background.");
    canvas = null;
    return;
  }

  document.body.prepend(canvas);
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  document.addEventListener("visibilitychange", handleVisibilityChange);

  if (!document.hidden) {
    animationFrame = window.requestAnimationFrame(drawParticles);
  }
}

function stopAnimation() {
  if (!canvas) return;

  window.cancelAnimationFrame(animationFrame);
  window.removeEventListener("resize", resizeCanvas);
  document.removeEventListener("visibilitychange", handleVisibilityChange);
  canvas.remove();
  canvas = null;
  context = null;
  points = [];
  animationFrame = 0;
}

motionPreference.addEventListener("change", () => {
  if (motionPreference.matches) {
    stopAnimation();
  } else {
    startAnimation();
  }
});

startAnimation();
