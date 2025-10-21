import GameController from "./controller/GameController.js";

class App {
  async run() {
    const gameController = new GameController();
    gameController.run();
  }
}

export default App;
