import MESSAGES from './constants/messages.js';
import Input from './IO/Input.js';
import Output from './IO/Output.js';

class App {
  constructor() {
    this.input = new Input();
    this.output = new Output();
  }

  async run() {
    try {
      const carNameInput = await this.input.getInput(MESSAGES.CAR_INPUT);
      this.output.printMessage(carNameInput);
    } catch (error) {
      this.output.printMessage(error.message);
      throw error;
    }
  }
}

export default App;
