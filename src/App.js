import { Console } from "@woowacourse/mission-utils";
import { MESSAGES } from "./Constants.js";
import { validateCarNames } from "./Validation.js";

class App {
  async run() {
    const carNamesInput = await Console.readLineAsync(MESSAGES.INPUT_CAR_NAMES);
    const carNames = validateCarNames(carNamesInput);

    const tryCountInput = await Console.readLineAsync(MESSAGES.INPUT_TRY_COUNT);
    const tryCount = validateTryCount(tryCountInput);
  }
}


export default App;
