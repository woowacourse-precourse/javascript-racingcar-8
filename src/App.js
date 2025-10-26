import InputView from './inputView.js';
import Validation from './validation.js';

class App {
  async run() {
    try {
      // 1. 자동차 이름 입력 및 검증
      const carNamesInput = await InputView.readCarNames();
      const carNames = Validation.validateCarNames(carNamesInput);

      // 2. 시도 횟수 입력 및 검증
      const tryCountInput = await InputView.tryCountInput();
      const tryCount = Validation.validateTryCount(tryCountInput);
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
}

export default App;
