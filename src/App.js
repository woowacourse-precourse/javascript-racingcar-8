import InputView from './inputView.js';
import Validation from './validation.js';

class App {
  async run() {
    try {
      // 1. 자동차 이름 입력
      const carNamesInput = await InputView.readCarNames();

      // 2. 유효성 검사
      const carNames = Validation.validateCarNames(carNamesInput);

      console.log(carNames);
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
}

export default App;
