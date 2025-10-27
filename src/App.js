import { Console } from "@woowacourse/mission-utils";

import { GAME_CONFIG, MESSAGES } from "./Constants.js";
import { validateCarNames, validateTryCount } from "./Validation.js";
import Game from "./Game.js";

class App {
  async run() {
    const carNamesInput = await Console.readLineAsync(MESSAGES.INPUT_CAR_NAMES);
    const carNames = validateCarNames(carNamesInput);

    const tryCountInput = await Console.readLineAsync(MESSAGES.INPUT_TRY_COUNT);
    const tryCount = validateTryCount(tryCountInput);

    Console.print(MESSAGES.RACE_RESULT_HEADER);
    const game = new Game(carNames);

    for (let i = 0; i < tryCount; i++) {
      game.playRound();
      this.printRoundResult(game.getRoundResult());
    }
  }

  printRoundResult(cars) {
    cars.forEach((car) => {
      const positionMarker = GAME_CONFIG.POSITION_MARKER.repeat(car.position);
      Console.print(`${car.name} : ${positionMarker}`);
    });
    Console.print("");
  }
}


export default App;
