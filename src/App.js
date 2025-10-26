import { RaceController } from "./controllers/index.js";

class App {
  async run() {
    const controller = new RaceController();
    await controller.run();
  }
}

export default App;
