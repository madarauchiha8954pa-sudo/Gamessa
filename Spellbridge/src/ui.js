export class UI {
  constructor(loadingScreen, statusMessage) {
    this.loadingScreen = loadingScreen;
    this.statusMessage = statusMessage;
  }

  showReady() {
    if (this.loadingScreen instanceof HTMLElement) {
      this.loadingScreen.hidden = true;
    }

    if (this.statusMessage instanceof HTMLElement) {
      this.statusMessage.textContent = "Canvas initialized · game systems ready for the next phase";
      this.statusMessage.dataset.state = "ready";
    }
  }
}
