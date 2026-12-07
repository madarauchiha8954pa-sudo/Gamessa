import { Game } from "./game.js";

const canvas = document.querySelector("#game-canvas");
const loadingScreen = document.querySelector("#loading-screen");
const statusMessage = document.querySelector("#game-status");

try {
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error("The game canvas could not be found.");
  }

  const game = new Game(canvas, loadingScreen, statusMessage);
  game.initialize();
} catch (error) {
  const message = error instanceof Error ? error.message : "The game could not be initialized.";
  console.error("Spellbridge initialization failed:", error);

  if (statusMessage instanceof HTMLElement) {
    statusMessage.textContent = message;
    statusMessage.dataset.state = "error";
  }

  if (loadingScreen instanceof HTMLElement) {
    loadingScreen.setAttribute("role", "alert");
    loadingScreen.textContent = message;
  }
}
