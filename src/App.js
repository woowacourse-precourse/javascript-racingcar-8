import InputView from './view/InputView.js';

class App {
  async run() {
    const input = new InputView();

    const cars = await input.inputString();
    const gameCount = await input.inputCount();
  }
}

export default App;
