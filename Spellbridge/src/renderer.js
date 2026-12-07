export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

const STARS = [
  98, 91, 1.5, 191, 157, 1, 298, 77, 1.3, 403, 132, 1,
  546, 86, 1.6, 663, 151, 1, 781, 79, 1.2, 875, 126, 1.5,
  730, 226, 0.9, 246, 232, 0.8, 462, 205, 0.8,
];

export class Renderer {
  constructor(canvas, context) {
    this.canvas = canvas;
    this.context = context;
    this.resizeObserver = null;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.lastFps = -1;
    this.fpsLabel = "";
    this.handleResize = this.resize.bind(this);

    this.skyGradient = context.createLinearGradient(0, 0, 0, GAME_HEIGHT);
    this.skyGradient.addColorStop(0, "#171b31");
    this.skyGradient.addColorStop(0.7, "#272542");
    this.skyGradient.addColorStop(1, "#40334c");

    this.shoreGradient = context.createLinearGradient(0, 340, 0, GAME_HEIGHT);
    this.shoreGradient.addColorStop(0, "#514568");
    this.shoreGradient.addColorStop(1, "#29283d");
  }

  initialize() {
    this.resize();
    window.addEventListener("resize", this.handleResize);

    if (typeof ResizeObserver !== "undefined") {
      this.resizeObserver = new ResizeObserver(this.handleResize);
      this.resizeObserver.observe(this.canvas);
    }
  }

  destroy() {
    window.removeEventListener("resize", this.handleResize);
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
  }

  resize() {
    const bounds = this.canvas.getBoundingClientRect();
    if (bounds.width === 0 || bounds.height === 0) {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(bounds.width * pixelRatio));
    const height = Math.max(1, Math.round(bounds.height * pixelRatio));

    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }

    this.scale = Math.min(width / GAME_WIDTH, height / GAME_HEIGHT);
    this.offsetX = (width - GAME_WIDTH * this.scale) / 2;
    this.offsetY = (height - GAME_HEIGHT * this.scale) / 2;
    this.context.setTransform(this.scale, 0, 0, this.scale, this.offsetX, this.offsetY);
  }

  getGameCoordinates(clientX, clientY, result = { x: 0, y: 0 }) {
    const bounds = this.canvas.getBoundingClientRect();
    const scale = Math.min(bounds.width / GAME_WIDTH, bounds.height / GAME_HEIGHT);

    if (scale === 0) {
      result.x = 0;
      result.y = 0;
      return result;
    }

    const offsetX = (bounds.width - GAME_WIDTH * scale) / 2;
    const offsetY = (bounds.height - GAME_HEIGHT * scale) / 2;
    result.x = (clientX - bounds.left - offsetX) / scale;
    result.y = (clientY - bounds.top - offsetY) / scale;
    return result;
  }

  render(fps = 0) {
    const context = this.context;
    context.fillStyle = this.skyGradient;
    context.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.drawStars();
    this.drawShorelines();
    this.drawTitle();
    this.drawFps(fps);
  }

  drawStars() {
    const context = this.context;
    context.fillStyle = "rgb(238 224 255 / 76%)";

    for (let index = 0; index < STARS.length; index += 3) {
      this.context.beginPath();
      context.arc(STARS[index], STARS[index + 1], STARS[index + 2], 0, Math.PI * 2);
      context.fill();
    }
  }

  drawShorelines() {
    const context = this.context;
    context.fillStyle = this.shoreGradient;
    context.beginPath();
    context.moveTo(0, 352);
    context.lineTo(120, 330);
    context.lineTo(235, 353);
    context.lineTo(325, 347);
    context.lineTo(390, GAME_HEIGHT);
    context.lineTo(0, GAME_HEIGHT);
    context.fill();

    context.beginPath();
    context.moveTo(650, GAME_HEIGHT);
    context.lineTo(710, 350);
    context.lineTo(795, 339);
    context.lineTo(875, 360);
    context.lineTo(GAME_WIDTH, 340);
    context.lineTo(GAME_WIDTH, GAME_HEIGHT);
    context.fill();
  }

  drawTitle() {
    const context = this.context;
    context.textAlign = "center";
    context.fillStyle = "#f3f0e9";
    context.font = "600 34px Segoe UI, system-ui, sans-serif";
    context.fillText("A world between two shores", GAME_WIDTH / 2, 279);
    context.fillStyle = "#c1b4e2";
    context.font = "500 13px Segoe UI, system-ui, sans-serif";
    context.letterSpacing = "3px";
    context.fillText("THE MAGIC IS ALMOST READY", GAME_WIDTH / 2, 307);
    context.letterSpacing = "normal";
  }

  drawFps(fps) {
    if (fps !== this.lastFps) {
      this.lastFps = fps;
      this.fpsLabel = `${fps} FPS`;
    }

    const context = this.context;
    context.textAlign = "left";
    context.fillStyle = "rgb(12 15 24 / 72%)";
    context.fillRect(16, 16, 72, 26);
    context.fillStyle = "#d7d2e7";
    context.font = "12px Segoe UI, system-ui, sans-serif";
    context.fillText(this.fpsLabel, 25, 33);
  }
}
