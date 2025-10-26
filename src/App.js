import { MissionUtils } from "@woowacourse/mission-utils";
import { parseAttemptCount, parseCarNames } from "./InputValidator.js";
class App {
  async run() {
    let inputName = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n"
    );

    const cars = parseCarNames(inputName);

    let inputCnt = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요? \n"
    );
    MissionUtils.Console.print("");

    const cnt = parseAttemptCount(inputCnt);
    const carsDistances = Array(cars.length).fill(0);

    MissionUtils.Console.print(`실행 결과`);

    for (let i = 0; i < cnt; i++) {
      this.moveCars(cars, carsDistances);
      MissionUtils.Console.print("");
    }

    const winners = this.getWinners(cars, carsDistances);
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }

  moveCars(cars, carsDistances) {
    return cars.map((car, idx) => {
      const randomNumber = MissionUtils.Random.pickNumberInRange(0, 9);
      if (randomNumber >= 4) carsDistances[idx] += 1;
      const distance = "-".repeat(carsDistances[idx]);
      MissionUtils.Console.print(`${car} : ${distance}`);
    });
  }

  getWinners(cars, carsDistances) {
    const maxDistance = Math.max(...carsDistances);
    return cars.filter((_, idx) => carsDistances[idx] === maxDistance);
  }
}

export default App;