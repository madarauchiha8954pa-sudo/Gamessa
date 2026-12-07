import { GAME_HEIGHT, GAME_WIDTH } from "./constants.js";
import { ParticleSystem } from "./particles.js";

const STAR_POSITIONS = [
  50, 67, 1, 131, 118, 1.3, 206, 52, 0.8, 274, 157, 1,
  339, 83, 1.2, 412, 43, 0.9, 506, 117, 1.1, 582, 61, 0.8,
  655, 145, 1.3, 741, 79, 0.9, 810, 48, 1.1, 906, 121, 1,
  89, 205, 0.8, 247, 221, 0.7, 690, 201, 0.8, 879, 220, 0.7,
];

function createLayer() {
  const canvas = document.createElement("canvas");
  canvas.width = GAME_WIDTH;
  canvas.height = GAME_HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Unable to create the cached canvas scene.");
  }
  return { canvas, context };
}

export class Environment {
  constructor() {
    this.sky = createLayer();
    this.mountains = createLayer();
    this.ruins = createLayer();
    this.platforms = createLayer();
    this.particles = new ParticleSystem();

    this.drawSky();
    this.drawMountains();
    this.drawRuins();
    this.drawPlatforms();
  }

  render(context, elapsedTime) {
    context.drawImage(this.sky.canvas, 0, 0);

    const mountainOffset = Math.sin(elapsedTime * 0.08) * 1.5;
    context.drawImage(this.mountains.canvas, mountainOffset, 0);
    context.drawImage(this.ruins.canvas, -mountainOffset * 1.8, 0);

    this.drawAetherArc(context, elapsedTime);
    context.drawImage(this.platforms.canvas, 0, 0);
    this.particles.render(context, elapsedTime);
  }

  drawSky() {
    const context = this.sky.context;
    const gradient = context.createLinearGradient(0, 0, 0, GAME_HEIGHT);
    gradient.addColorStop(0, "#090f25");
    gradient.addColorStop(0.48, "#17203b");
    gradient.addColorStop(0.78, "#332b4b");
    gradient.addColorStop(1, "#59415b");
    context.fillStyle = gradient;
    context.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const horizonGlow = context.createRadialGradient(480, 314, 18, 480, 314, 390);
    horizonGlow.addColorStop(0, "rgb(133 106 255 / 27%)");
    horizonGlow.addColorStop(0.48, "rgb(83 92 174 / 13%)");
    horizonGlow.addColorStop(1, "rgb(29 35 68 / 0%)");
    context.fillStyle = horizonGlow;
    context.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.drawMoon(context);
    this.drawStars(context);
    this.drawHaze(context);
  }

  drawMoon(context) {
    const halo = context.createRadialGradient(480, 151, 3, 480, 151, 94);
    halo.addColorStop(0, "rgb(161 203 255 / 31%)");
    halo.addColorStop(0.34, "rgb(122 159 255 / 11%)");
    halo.addColorStop(1, "rgb(122 159 255 / 0%)");
    context.fillStyle = halo;
    context.fillRect(374, 45, 212, 212);

    const moon = context.createRadialGradient(465, 135, 4, 480, 151, 38);
    moon.addColorStop(0, "#eef4ff");
    moon.addColorStop(0.52, "#c8d6f2");
    moon.addColorStop(1, "#8c9bc9");
    context.beginPath();
    context.arc(480, 151, 32, 0, Math.PI * 2);
    context.fillStyle = moon;
    context.fill();

    context.fillStyle = "rgb(82 94 141 / 24%)";
    context.beginPath();
    context.arc(492, 143, 5, 0, Math.PI * 2);
    context.arc(467, 161, 3, 0, Math.PI * 2);
    context.fill();
  }

  drawStars(context) {
    context.fillStyle = "rgb(225 235 255 / 80%)";
    for (let index = 0; index < STAR_POSITIONS.length; index += 3) {
      context.beginPath();
      context.arc(
        STAR_POSITIONS[index],
        STAR_POSITIONS[index + 1],
        STAR_POSITIONS[index + 2],
        0,
        Math.PI * 2,
      );
      context.fill();
    }

    context.strokeStyle = "rgb(183 163 255 / 55%)";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(359, 176);
    context.lineTo(359, 184);
    context.moveTo(355, 180);
    context.lineTo(363, 180);
    context.moveTo(784, 166);
    context.lineTo(784, 172);
    context.moveTo(781, 169);
    context.lineTo(787, 169);
    context.stroke();
  }

  drawHaze(context) {
    const haze = context.createLinearGradient(0, 258, 0, 398);
    haze.addColorStop(0, "rgb(132 133 210 / 0%)");
    haze.addColorStop(0.55, "rgb(151 143 209 / 12%)");
    haze.addColorStop(1, "rgb(147 135 205 / 0%)");
    context.fillStyle = haze;
    context.fillRect(0, 258, GAME_WIDTH, 140);
  }

  drawMountains() {
    const context = this.mountains.context;
    context.fillStyle = "#171b34";
    context.beginPath();
    context.moveTo(0, 346);
    context.lineTo(0, 310);
    context.lineTo(76, 254);
    context.lineTo(119, 293);
    context.lineTo(190, 224);
    context.lineTo(251, 292);
    context.lineTo(323, 249);
    context.lineTo(394, 316);
    context.lineTo(478, 263);
    context.lineTo(548, 309);
    context.lineTo(626, 235);
    context.lineTo(701, 302);
    context.lineTo(764, 254);
    context.lineTo(838, 315);
    context.lineTo(912, 266);
    context.lineTo(GAME_WIDTH, 307);
    context.lineTo(GAME_WIDTH, 372);
    context.closePath();
    context.fill();

    context.fillStyle = "rgb(38 38 68 / 78%)";
    context.beginPath();
    context.moveTo(0, 355);
    context.lineTo(0, 331);
    context.lineTo(110, 291);
    context.lineTo(188, 325);
    context.lineTo(276, 277);
    context.lineTo(370, 337);
    context.lineTo(470, 298);
    context.lineTo(557, 341);
    context.lineTo(673, 285);
    context.lineTo(769, 340);
    context.lineTo(860, 295);
    context.lineTo(GAME_WIDTH, 330);
    context.lineTo(GAME_WIDTH, 382);
    context.closePath();
    context.fill();
  }

  drawRuins() {
    const context = this.ruins.context;
    const stone = context.createLinearGradient(0, 180, 0, 410);
    stone.addColorStop(0, "rgb(73 70 105 / 90%)");
    stone.addColorStop(1, "rgb(31 34 58 / 96%)");

    context.strokeStyle = "rgb(115 116 163 / 45%)";
    context.lineWidth = 13;
    context.beginPath();
    context.moveTo(355, 392);
    context.lineTo(355, 306);
    context.quadraticCurveTo(476, 198, 591, 300);
    context.lineTo(591, 390);
    context.stroke();

    context.fillStyle = stone;
    this.drawBrokenTower(context, 69, 222, 42, 170);
    this.drawBrokenTower(context, 139, 280, 28, 112);
    this.drawBrokenTower(context, 840, 240, 40, 153);
    this.drawBrokenTower(context, 895, 296, 25, 98);

    context.fillStyle = "#555570";
    context.beginPath();
    context.moveTo(345, 307);
    context.lineTo(362, 293);
    context.lineTo(377, 305);
    context.lineTo(377, 395);
    context.lineTo(345, 395);
    context.closePath();
    context.fill();
    context.beginPath();
    context.moveTo(574, 302);
    context.lineTo(592, 291);
    context.lineTo(606, 307);
    context.lineTo(606, 395);
    context.lineTo(574, 395);
    context.closePath();
    context.fill();

    context.strokeStyle = "rgb(160 152 203 / 70%)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(352, 319);
    context.lineTo(358, 329);
    context.lineTo(352, 339);
    context.moveTo(581, 321);
    context.lineTo(587, 331);
    context.lineTo(581, 341);
    context.stroke();

    context.fillStyle = "rgb(117 106 155 / 70%)";
    context.beginPath();
    context.moveTo(395, 281);
    context.lineTo(420, 259);
    context.lineTo(444, 274);
    context.lineTo(456, 271);
    context.lineTo(469, 255);
    context.lineTo(498, 269);
    context.lineTo(514, 253);
    context.lineTo(542, 271);
    context.lineTo(564, 260);
    context.lineTo(583, 280);
    context.lineTo(579, 294);
    context.lineTo(402, 295);
    context.closePath();
    context.fill();

    this.drawRuinTowerDetails(context, 69, 222, 42, 170);
    this.drawRuinTowerDetails(context, 840, 240, 40, 153);
  }

  drawBrokenTower(context, x, top, width, height) {
    const base = top + height;
    context.beginPath();
    context.moveTo(x, base);
    context.lineTo(x + 2, top + 23);
    context.lineTo(x + width * 0.3, top + 28);
    context.lineTo(x + width * 0.48, top);
    context.lineTo(x + width * 0.68, top + 21);
    context.lineTo(x + width, top + 16);
    context.lineTo(x + width - 3, base);
    context.closePath();
    context.fill();

    context.fillStyle = "rgb(161 153 197 / 35%)";
    context.fillRect(x - 5, base - 12, width + 10, 12);
    context.fillStyle = "rgb(112 106 145 / 65%)";
    context.fillRect(x - 7, top + 37, width + 14, 8);
    context.fillRect(x - 5, top + 80, width + 10, 6);
  }

  drawRuinTowerDetails(context, x, top, width, height) {
    const base = top + height;
    context.strokeStyle = "rgb(183 163 255 / 58%)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x + width / 2, top + 48);
    context.lineTo(x + width / 2 - 5, top + 57);
    context.lineTo(x + width / 2, top + 66);
    context.lineTo(x + width / 2 + 5, top + 57);
    context.closePath();
    context.stroke();
    context.beginPath();
    context.moveTo(x + width / 2, base - 34);
    context.lineTo(x + width / 2, base - 16);
    context.moveTo(x + width / 2 - 6, base - 26);
    context.lineTo(x + width / 2 + 6, base - 26);
    context.stroke();
  }

  drawPlatforms() {
    const context = this.platforms.context;
    this.drawCliff(context, true);
    this.drawCliff(context, false);

    this.drawStonePlatform(context, 288, 384, 105, 36, true);
    this.drawStonePlatform(context, 420, 350, 124, 40, true);
    this.drawStonePlatform(context, 571, 379, 105, 36, true);
    this.drawStonePlatform(context, 371, 298, 58, 25, false);
    this.drawStonePlatform(context, 606, 286, 65, 27, false);

    this.drawHazardCrystals(context, 541, 424);
    this.drawRunePillar(context, 219, 343);
    this.drawRunePillar(context, 743, 333);
  }

  drawCliff(context, isLeft) {
    const gradient = context.createLinearGradient(0, 360, 0, GAME_HEIGHT);
    gradient.addColorStop(0, "#67637e");
    gradient.addColorStop(0.14, "#39384f");
    gradient.addColorStop(1, "#171b2d");
    context.fillStyle = gradient;
    context.beginPath();

    if (isLeft) {
      context.moveTo(0, 385);
      context.lineTo(58, 376);
      context.lineTo(117, 389);
      context.lineTo(186, 378);
      context.lineTo(247, 393);
      context.lineTo(288, 384);
      context.lineTo(327, GAME_HEIGHT);
      context.lineTo(0, GAME_HEIGHT);
    } else {
      context.moveTo(676, 379);
      context.lineTo(727, 389);
      context.lineTo(783, 374);
      context.lineTo(841, 388);
      context.lineTo(906, 373);
      context.lineTo(GAME_WIDTH, 382);
      context.lineTo(GAME_WIDTH, GAME_HEIGHT);
      context.lineTo(649, GAME_HEIGHT);
    }

    context.closePath();
    context.fill();

    context.strokeStyle = "rgb(174 165 205 / 42%)";
    context.lineWidth = 3;
    context.beginPath();
    if (isLeft) {
      context.moveTo(0, 385);
      context.lineTo(58, 376);
      context.lineTo(117, 389);
      context.lineTo(186, 378);
      context.lineTo(247, 393);
      context.lineTo(288, 384);
    } else {
      context.moveTo(676, 379);
      context.lineTo(727, 389);
      context.lineTo(783, 374);
      context.lineTo(841, 388);
      context.lineTo(906, 373);
      context.lineTo(GAME_WIDTH, 382);
    }
    context.stroke();

    context.strokeStyle = "rgb(17 20 38 / 55%)";
    context.lineWidth = 2;
    context.beginPath();
    if (isLeft) {
      context.moveTo(77, 401);
      context.lineTo(101, 431);
      context.lineTo(89, 473);
      context.moveTo(208, 402);
      context.lineTo(188, 443);
      context.lineTo(215, 475);
    } else {
      context.moveTo(748, 403);
      context.lineTo(767, 445);
      context.lineTo(751, 481);
      context.moveTo(897, 402);
      context.lineTo(873, 441);
      context.lineTo(894, 475);
    }
    context.stroke();
  }

  drawStonePlatform(context, x, y, width, height, runed) {
    const center = x + width / 2;
    context.fillStyle = "rgb(4 7 19 / 36%)";
    context.beginPath();
    context.ellipse(center, y + height + 12, width * 0.47, 10, 0, 0, Math.PI * 2);
    context.fill();

    context.fillStyle = "#34354e";
    context.beginPath();
    context.moveTo(x + 4, y + 9);
    context.lineTo(x + width - 3, y + 8);
    context.lineTo(x + width - 9, y + height - 5);
    context.lineTo(x + width * 0.72, y + height + 4);
    context.lineTo(x + width * 0.42, y + height - 1);
    context.lineTo(x + 11, y + height + 2);
    context.lineTo(x, y + 17);
    context.closePath();
    context.fill();

    context.fillStyle = "#77788e";
    context.beginPath();
    context.moveTo(x, y + 8);
    context.lineTo(x + 12, y);
    context.lineTo(x + width - 13, y + 1);
    context.lineTo(x + width, y + 8);
    context.lineTo(x + width - 8, y + 16);
    context.lineTo(x + 8, y + 16);
    context.closePath();
    context.fill();

    context.fillStyle = "#a9a9b5";
    context.beginPath();
    context.moveTo(x + 12, y + 2);
    context.lineTo(x + width - 14, y + 3);
    context.lineTo(x + width - 5, y + 8);
    context.lineTo(x + 6, y + 8);
    context.closePath();
    context.fill();

    context.strokeStyle = "rgb(225 225 238 / 65%)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x + 12, y + 1);
    context.lineTo(x + width - 14, y + 2);
    context.stroke();

    context.strokeStyle = "rgb(25 28 45 / 70%)";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(x + width * 0.34, y + 17);
    context.lineTo(x + width * 0.31, y + height * 0.56);
    context.lineTo(x + width * 0.38, y + height * 0.72);
    context.moveTo(x + width * 0.77, y + 18);
    context.lineTo(x + width * 0.73, y + height * 0.53);
    context.stroke();

    if (runed) {
      this.drawPlatformRune(context, center, y + height * 0.62, height);
    }
  }

  drawPlatformRune(context, x, y, height) {
    context.strokeStyle = "rgb(97 230 255 / 82%)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x, y - 7);
    context.lineTo(x - 4, y - 1);
    context.lineTo(x, y + 5);
    context.lineTo(x + 4, y - 1);
    context.closePath();
    context.moveTo(x, y + 5);
    context.lineTo(x, y + height * 0.15);
    context.moveTo(x - 5, y + 2);
    context.lineTo(x + 5, y + 2);
    context.stroke();
  }

  drawHazardCrystals(context, x, y) {
    context.fillStyle = "#402d49";
    context.beginPath();
    context.moveTo(x - 27, y + 20);
    context.lineTo(x - 14, y - 4);
    context.lineTo(x - 4, y + 17);
    context.lineTo(x + 8, y - 12);
    context.lineTo(x + 19, y + 18);
    context.lineTo(x + 31, y + 1);
    context.lineTo(x + 38, y + 23);
    context.closePath();
    context.fill();

    context.fillStyle = "#ed668f";
    context.beginPath();
    context.moveTo(x - 14, y - 4);
    context.lineTo(x - 12, y + 17);
    context.lineTo(x - 4, y + 17);
    context.closePath();
    context.moveTo(x + 8, y - 12);
    context.lineTo(x + 7, y + 18);
    context.lineTo(x + 19, y + 18);
    context.closePath();
    context.moveTo(x + 31, y + 1);
    context.lineTo(x + 27, y + 21);
    context.lineTo(x + 38, y + 23);
    context.closePath();
    context.fill();

    context.strokeStyle = "rgb(255 122 174 / 65%)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x - 14, y - 4);
    context.lineTo(x - 12, y + 14);
    context.moveTo(x + 8, y - 12);
    context.lineTo(x + 7, y + 14);
    context.moveTo(x + 31, y + 1);
    context.lineTo(x + 27, y + 18);
    context.stroke();
  }

  drawRunePillar(context, x, y) {
    context.fillStyle = "#45435f";
    context.beginPath();
    context.moveTo(x, y + 32);
    context.lineTo(x + 5, y + 4);
    context.lineTo(x + 14, y - 7);
    context.lineTo(x + 23, y + 4);
    context.lineTo(x + 27, y + 32);
    context.closePath();
    context.fill();
    context.fillStyle = "#85829f";
    context.beginPath();
    context.moveTo(x + 5, y + 4);
    context.lineTo(x + 14, y - 7);
    context.lineTo(x + 23, y + 4);
    context.lineTo(x + 21, y + 8);
    context.lineTo(x + 7, y + 8);
    context.closePath();
    context.fill();

    context.strokeStyle = "rgb(112 222 255 / 83%)";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(x + 14, y + 10);
    context.lineTo(x + 10, y + 16);
    context.lineTo(x + 14, y + 22);
    context.lineTo(x + 18, y + 16);
    context.closePath();
    context.stroke();
  }

  drawAetherArc(context, elapsedTime) {
    const pulse = 0.22 + (Math.sin(elapsedTime * 1.2) + 1) * 0.08;
    context.save();
    context.globalAlpha = pulse;
    context.strokeStyle = "#74e8ff";
    context.lineWidth = 2;
    context.shadowColor = "#62dfff";
    context.shadowBlur = 12;
    context.beginPath();
    context.moveTo(276, 392);
    context.bezierCurveTo(378, 327, 581, 327, 684, 391);
    context.stroke();

    context.strokeStyle = "#b898ff";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(300, 400);
    context.bezierCurveTo(404, 346, 554, 344, 660, 399);
    context.stroke();
    context.restore();
  }
}
