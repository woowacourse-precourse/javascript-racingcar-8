import InputView from './InputView.js';
import Validation from './Validation.js';
import RacingCar from './RacingCar.js';
import OutputView from './OutputView.js';

class App {
  async run() {
    try {
      // 1. 자동차 이름 입력 및 검증
      const carNamesInput = await InputView.readCarNames();
      const carNames = Validation.validateCarNames(carNamesInput);

      // 2. 시도 횟수 입력 및 검증
      const tryCountInput = await InputView.readTryCount();
      const tryCount = Validation.validateTryCount(tryCountInput);

      // 3. 자동차 객체 배열 생성
      let cars = RacingCar.createCars(carNames);
      // 4. (임시) 1회 레이스 진행 및 실행 결과 출력
      cars = RacingCar.raceOnce(cars);
      OutputView.printRaceResultHeader();
      OutputView.printRoundResult(cars);
    } catch (err) {
      console.error(err);
      throw err;
    }
  }
}

export default App;
