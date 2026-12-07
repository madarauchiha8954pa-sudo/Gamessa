import { Renderer } from "./renderer.js";
import { UI } from "./ui.js";

export class Game {
  constructor(canvas, loadingScreen, statusMessage) {
    this.canvas = canvas;
    this.ui = new UI(loadingScreen, statusMessage);
    this.renderer = null;
  }

  initialize() {
    const context = this.canvas.getContext("2d");
    if (!context) {
      throw new Error("This browser does not support the 2D canvas context.");
    }

    this.renderer = new Renderer(this.canvas, context);
    this.renderer.initialize();
    this.ui.showReady();
  }
}
