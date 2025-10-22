import Input from './Input.js';

class App {
  async run() {
    const carNames = await Input.readCarNames();
    console.log(carNames);
  }
}

export default App;
