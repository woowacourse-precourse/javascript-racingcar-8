import { Console } from "@woowacourse/mission-utils";
import { createCars, getWinners, playRound } from "./Racing.js";
import { validateCarName, validateAttemptCount } from "./Validation.js";

class App {
  async run() {
    try {
      const carNames = await Console.readLineAsync(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );
      validateCarName(carNames);
      const attemptCount = await Console.readLineAsync(
        "시도할 횟수는 몇 회인가요?\n"
      );
      validateAttemptCount(attemptCount);
      let cars = createCars(carNames);
      for (let i = 1; i <= attemptCount; i++) {
        cars = playRound(cars);
        cars.forEach((car) => {
          Console.print(`${car.name} : ${"-".repeat(car.position)}`);
        });
        Console.print("");
      }

      const winners = getWinners(cars);
      Console.print(`최종 우승자 : ${winners.join(", ")}`);
    } catch (error) {
      Console.print(error.message);
      throw error;
    }
  }
}

export default App;
