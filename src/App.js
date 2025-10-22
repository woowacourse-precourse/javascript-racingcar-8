import Input from './Input.js';

class App {
  async run() {
    const carNames = await Input.readCarNames();
    const tryCount = await Input.readTryCount();
  }
}

export default App;
