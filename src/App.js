import RacingGame from "./usecases/RacingGame.js";

class App {
  async run() {
    const game = new RacingGame();
    await game.run();
  }
}

export default App;
