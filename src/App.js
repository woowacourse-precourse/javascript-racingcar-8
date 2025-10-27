import { Console } from "@woowacourse/mission-utils";

import { getCarName, getRounds } from "./utils/input.js";
import { validateCarName, validateRounds } from "./utils/validate.js";
import { race } from "./utils/race.js";
import { getWinners, printWinners } from "./utils/winner.js";
import Car from "./model/Car.js";

import { ERROR_MESSAGES } from "./utils/constants.js";

class App {
  async run() {
    try {
      const inputCarName = await getCarName();
      const carNames = validateCarName(inputCarName);

      const inputRounds = await getRounds();
      const rounds = validateRounds(inputRounds);

      const cars = carNames.map((name) => new Car(name));
      Console.print("\n실행 결과");

      race(cars, rounds);

      const winners = getWinners(cars);
      printWinners(winners);
    } catch (error) {
      Console.print(`${ERROR_MESSAGES.PREFIX} ${error.message}`);
      throw new Error(`${ERROR_MESSAGES.PREFIX} ${error.message}`);
    }
  }
}

export default App;
