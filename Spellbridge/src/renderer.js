const SCENE_WIDTH = 960;
const SCENE_HEIGHT = 540;

export class Renderer {
  constructor(canvas, context) {
    this.canvas = canvas;
    this.context = context;
    this.resizeObserver = null;
  }

  initialize() {
    this.resize();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.canvas);
    this.render();
  }

  resize() {
    const bounds = this.canvas.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;
    const width = Math.max(1, Math.round(bounds.width * pixelRatio));
    const height = Math.max(1, Math.round(bounds.height * pixelRatio));

    if (this.canvas.width !== width || this.canvas.height !== height) {
      this.canvas.width = width;
      this.canvas.height = height;
    }

    this.context.setTransform(width / SCENE_WIDTH, 0, 0, height / SCENE_HEIGHT, 0, 0);
    this.render();
  }

  render() {
    const context = this.context;
    const sky = context.createLinearGradient(0, 0, 0, SCENE_HEIGHT);
    sky.addColorStop(0, "#171b31");
    sky.addColorStop(0.7, "#272542");
    sky.addColorStop(1, "#40334c");
    context.fillStyle = sky;
    context.fillRect(0, 0, SCENE_WIDTH, SCENE_HEIGHT);

    this.drawStars();
    this.drawShorelines();
    this.drawTitle();
  }

  drawStars() {
    const stars = [
      [98, 91, 1.5], [191, 157, 1], [298, 77, 1.3], [403, 132, 1],
      [546, 86, 1.6], [663, 151, 1], [781, 79, 1.2], [875, 126, 1.5],
      [730, 226, 0.9], [246, 232, 0.8], [462, 205, 0.8],
    ];

    this.context.fillStyle = "rgb(238 224 255 / 76%)";
    for (const [x, y, radius] of stars) {
      this.context.beginPath();
      this.context.arc(x, y, radius, 0, Math.PI * 2);
      this.context.fill();
    }
  }

  drawShorelines() {
    const context = this.context;
    const leftShore = context.createLinearGradient(0, 355, 0, 540);
    leftShore.addColorStop(0, "#514568");
    leftShore.addColorStop(1, "#29283d");
    context.fillStyle = leftShore;
    context.beginPath();
    context.moveTo(0, 352);
    context.lineTo(120, 330);
    context.lineTo(235, 353);
    context.lineTo(325, 347);
    context.lineTo(390, 540);
    context.lineTo(0, 540);
    context.fill();

    const rightShore = context.createLinearGradient(0, 340, 0, 540);
    rightShore.addColorStop(0, "#514568");
    rightShore.addColorStop(1, "#29283d");
    context.fillStyle = rightShore;
    context.beginPath();
    context.moveTo(650, 540);
    context.lineTo(710, 350);
    context.lineTo(795, 339);
    context.lineTo(875, 360);
    context.lineTo(960, 340);
    context.lineTo(960, 540);
    context.fill();
  }

  drawTitle() {
    const context = this.context;
    context.textAlign = "center";
    context.fillStyle = "#f3f0e9";
    context.font = "600 34px Segoe UI, system-ui, sans-serif";
    context.fillText("A world between two shores", SCENE_WIDTH / 2, 279);
    context.fillStyle = "#c1b4e2";
    context.font = "500 13px Segoe UI, system-ui, sans-serif";
    context.letterSpacing = "3px";
    context.fillText("THE MAGIC IS ALMOST READY", SCENE_WIDTH / 2, 307);
    context.letterSpacing = "normal";
  }
}
