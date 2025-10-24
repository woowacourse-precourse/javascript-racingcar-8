import { ERROR_MESSAGES } from './constants/error';
import Car from './model/Car';
import { isEmpty } from './utils/validator';
import RacingView from './view/RacingView';

class App {
  async run() {
    const carNames = (await RacingView.readCarNames()).split(',');

    if (carNames.some((name) => isEmpty(name))) {
      throw Error(ERROR_MESSAGES.INPUT_EMPTY_CARNAME);
    }

    const cars = carNames.map((name) => new Car(name.trim()));

    const tryCount = Number(await RacingView.readTryCount());

    if (!Number.isInteger(tryCount) || tryCount <= 0) {
      throw Error(ERROR_MESSAGES.INVALID_NUMBER);
    }
  }
}

export default App;
