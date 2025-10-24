import RacingController from './controller/racingController.js';
import OutputView from './view/outputView.js';

class App {
  async run() {
    try {
      const controller = new RacingController();
      await controller.run();
    } catch (error) {
      OutputView.printError(error.message);
      throw error;
    }
  }
}

export default App;
