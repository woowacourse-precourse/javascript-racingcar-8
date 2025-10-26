import RacingController from './controller/RacingController.js';
import InputView from './view/InputView.js';
import OutputView from './view/OutputView.js';

class App {
  constructor() {
    this.inputView = new InputView();
    this.outputView = new OutputView();
  }

  async run() {
    try {
      const carNames = await this.inputView.getCarNames();
      const tryCount = await this.inputView.getTryCount();

      this.outputView.printResultMessage();

      const carRacing = new RacingController();
      carRacing.run(carNames, tryCount);
    } catch (error) {
      this.outputView.printError(error.message);
      throw error;
    }
  }
}

export default App;
