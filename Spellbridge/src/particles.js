import { GAME_WIDTH } from "./constants.js";

const PARTICLE_COUNT = 18;

export class ParticleSystem {
  constructor() {
    this.x = new Float32Array(PARTICLE_COUNT);
    this.y = new Float32Array(PARTICLE_COUNT);
    this.speed = new Float32Array(PARTICLE_COUNT);
    this.phase = new Float32Array(PARTICLE_COUNT);
    this.drift = new Float32Array(PARTICLE_COUNT);
    this.size = new Float32Array(PARTICLE_COUNT);

    for (let index = 0; index < PARTICLE_COUNT; index += 1) {
      this.x[index] = (index * 137 + 41) % GAME_WIDTH;
      this.y[index] = 197 + ((index * 83) % 248);
      this.speed[index] = 4 + (index % 5) * 1.7;
      this.phase[index] = index * 1.31;
      this.drift[index] = 7 + (index % 4) * 2;
      this.size[index] = 4 + (index % 3) * 2;
    }

    this.glow = document.createElement("canvas");
    this.glow.width = 20;
    this.glow.height = 20;
    const context = this.glow.getContext("2d");
    if (!context) {
      throw new Error("Unable to create the magical particle texture.");
    }

    const gradient = context.createRadialGradient(10, 10, 0, 10, 10, 10);
    gradient.addColorStop(0, "rgb(187 250 255 / 95%)");
    gradient.addColorStop(0.2, "rgb(103 221 255 / 74%)");
    gradient.addColorStop(1, "rgb(103 221 255 / 0%)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 20, 20);
  }

  render(context, elapsedTime) {
    context.save();
    context.globalCompositeOperation = "lighter";

    for (let index = 0; index < PARTICLE_COUNT; index += 1) {
      const x = (this.x[index] + elapsedTime * this.speed[index]) % GAME_WIDTH;
      const y = this.y[index] + Math.sin(elapsedTime * 0.7 + this.phase[index]) * this.drift[index];
      const pulse = 0.55 + Math.sin(elapsedTime * 1.8 + this.phase[index]) * 0.2;
      const size = this.size[index];
      context.globalAlpha = pulse;
      context.drawImage(this.glow, x - size / 2, y - size / 2, size, size);
    }

    context.restore();
  }
}
