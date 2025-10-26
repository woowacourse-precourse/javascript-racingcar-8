import RaceController from "./controller/RaceController.js";

class App {
  async run() {
    const raceController = new RaceController();
    return raceController.run();
  }
}

export default App;
