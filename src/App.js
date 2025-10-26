import * as MissionUtils from "@woowacourse/mission-utils";
import Car from "./Car.js";

class App {
  async input() {
    const userInput = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const carNames = userInput.split(",");
    if (
      carNames.some((name) => name.trim().length > 5 || name.trim().length == 0)
    ) {
      throw new Error(
        "[ERROR] 자동차 이름은 1글자 이상, 5글자 이하로 입력해야 합니다."
      );
    } else if (new Set(carNames).size < 2) {
      throw new Error(
        "[ERROR] 중복되지 않는 자동차 이름을 최소 2개 이상 입력해야 합니다."
      );
    }
    return carNames;
  }

  async inputRaceRound() {
    const userInput = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );
    return userInput;
  }

  async makeRacingCar(carNames) {
    const racingCars = [];
    carNames.map((name) => {
      const newCar = new Car(name);
      racingCars.push(newCar);
    });

    return racingCars;
  }

  async runRace(racingCars, racingRound) {
    MissionUtils.Console.print("실행 결과");
    for (let i = 0; i < racingRound; i++) {
      await this.runRound(racingCars);
      MissionUtils.Console.print("");
    }
  }

  async runRound(racingCars) {
    racingCars.map((car) => {
      car.move();
      MissionUtils.Console.print(car.display());
    });
  }

  async getWinner(racingCars) {
    const moves = [];
    racingCars.map((car) => moves.push(car.getPosition()));
    const maxScore = Math.max(...moves);
    const winners = [];

    racingCars.map((car) => {
      if (car.getPosition() === maxScore) {
        winners.push(car.display());
      }
    });

    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }

  async run() {
    const carNames = await this.input();

    const racingRound = await this.inputRaceRound();

    const racingCars = await this.makeRacingCar(carNames);

    await this.runRace(racingCars, racingRound);

    await this.getWinner(racingCars);
  }
}

export default App;
