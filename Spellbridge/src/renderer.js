import { Environment } from "./environment.js";
import { GAME_HEIGHT, GAME_WIDTH } from "./constants.js";

export { GAME_HEIGHT, GAME_WIDTH };

export class Renderer {
  constructor(canvas, context) {
    this.canvas = canvas;
    this.context = context;
    this.environment = null;
    this.resizeObserver = null;
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.lastFps = -1;
    this.fpsLabel = "";
    this.handleResize = this.resize.bind(this);
  }

  initialize() {
    this.environment = new Environment();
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

  render(fps = 0, elapsedTime = 0) {
    this.environment.render(this.context, elapsedTime);
    this.drawFps(fps);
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
