import { Renderer } from "./renderer.js";
import { UI } from "./ui.js";

export const GAME_STATES = Object.freeze({
  LOADING: "loading",
  READY: "ready",
  RUNNING: "running",
  PAUSED: "paused",
});

const MAX_DELTA_TIME = 0.1;

export class Game {
  constructor(canvas, loadingScreen, statusMessage) {
    this.canvas = canvas;
    this.ui = new UI(loadingScreen, statusMessage);
    this.renderer = null;
    this.state = GAME_STATES.LOADING;
    this.animationFrameId = null;
    this.lastFrameTime = null;
    this.fps = 0;
    this.fpsFrameCount = 0;
    this.fpsElapsed = 0;
    this.elapsedTime = 0;
    this.mousePosition = { x: 0, y: 0 };
    this.initialized = false;

    this.frame = this.frame.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleMouseMove = this.handleMouseMove.bind(this);
  }

  initialize() {
    if (this.initialized) {
      return;
    }

    const context = this.canvas.getContext("2d");
    if (!context) {
      throw new Error("This browser does not support the 2D canvas context.");
    }

    this.renderer = new Renderer(this.canvas, context);
    this.renderer.initialize();
    this.canvas.addEventListener("keydown", this.handleKeyDown);
    this.canvas.addEventListener("mousemove", this.handleMouseMove);
    this.initialized = true;
    this.state = GAME_STATES.READY;
    this.ui.showReady();
    this.start();
  }

  start() {
    if (!this.initialized || this.state === GAME_STATES.RUNNING) {
      return;
    }

    this.state = GAME_STATES.RUNNING;
    this.lastFrameTime = null;
    this.animationFrameId = requestAnimationFrame(this.frame);
  }

  pause() {
    if (this.state !== GAME_STATES.RUNNING) {
      return;
    }

    this.state = GAME_STATES.PAUSED;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
    this.lastFrameTime = null;
  }

  update(deltaTime) {
    if (this.state !== GAME_STATES.RUNNING) {
      return;
    }

    this.elapsedTime += deltaTime;
    this.fpsFrameCount += 1;
    this.fpsElapsed += deltaTime;
    if (this.fpsElapsed >= 1) {
      this.fps = Math.round(this.fpsFrameCount / this.fpsElapsed);
      this.fpsFrameCount = 0;
      this.fpsElapsed %= 1;
    }
  }

  render() {
    if (this.renderer) {
      this.renderer.render(this.fps, this.elapsedTime);
    }
  }

  frame(timestamp) {
    this.animationFrameId = null;
    if (this.state !== GAME_STATES.RUNNING) {
      return;
    }

    const deltaTime = this.lastFrameTime === null
      ? 0
      : Math.min((timestamp - this.lastFrameTime) / 1000, MAX_DELTA_TIME);
    this.lastFrameTime = timestamp;

    this.update(deltaTime);
    this.render();

    if (this.state === GAME_STATES.RUNNING) {
      this.animationFrameId = requestAnimationFrame(this.frame);
    }
  }

  handleKeyDown(event) {
    if (
      this.state === GAME_STATES.RUNNING
      && (event.code === "Space"
        || event.code === "ArrowUp"
        || event.code === "ArrowDown"
        || event.code === "ArrowLeft"
        || event.code === "ArrowRight")
    ) {
      event.preventDefault();
    }
  }

  handleMouseMove(event) {
    if (this.renderer) {
      this.renderer.getGameCoordinates(
        event.clientX,
        event.clientY,
        this.mousePosition,
      );
    }
  }
}
