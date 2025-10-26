import { MissionUtils } from "@woowacourse/mission-utils";
import { racingCarInputParser, isValidRacingCount } from "./parser.js";
import Car from "./Car.js";

class App {
  async run() {
    try {
      const racingCarInput = await MissionUtils.Console.readLineAsync(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );

      const racingCountInput = await MissionUtils.Console.readLineAsync(
        "시도할 횟수는 몇 회인가요?\n"
      );

      MissionUtils.Console.print("");

      const racingCarNames = racingCarInputParser(racingCarInput);
      const racingCount = isValidRacingCount(racingCountInput);

      const racingCars = racingCarNames.map(
        (racingCarName) => new Car(racingCarName)
      );

      for (let i = 0; i < racingCount; i++) {
        racingCars.forEach((racingCar) => {
          racingCar.move();
          const positionMark = "-".repeat(racingCar.getPosition());
          MissionUtils.Console.print(
            `${racingCar.getName()} : ${positionMark}`
          );
        });
        MissionUtils.Console.print("");
      }

      const maxPosition = Math.max(
        ...racingCars.map((racingCar) => racingCar.getPosition())
      );

      const winners = racingCars
        .filter((racingCar) => racingCar.getPosition() === maxPosition)
        .map((racingCar) => racingCar.getName());

      MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
    } catch (error) {
      MissionUtils.Console.print(`[ERROR] : ${error.message}`);
      throw new Error(`[ERROR] : ${error.message}`);
    }
  }
}

export default App;
