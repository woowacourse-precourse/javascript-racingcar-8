import { MissionUtils } from "@woowacourse/mission-utils";
class App {
  async run() {
    let inputName = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n"
    );

    let inputCnt = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요? \n"
    );
    MissionUtils.Console.print("");

    const cars = this.parseCarNames(inputName);
    const cnt = this.parseAttemptCount(inputCnt);
    const carsDistances = Array(cars.length).fill(0);

    MissionUtils.Console.print(`실행 결과`);

    for (let i = 0; i < cnt; i++) {
      this.moveCars(cars, carsDistances);
      MissionUtils.Console.print("");
    }

    const winners = this.getWinners(cars, carsDistances);
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }

  parseCarNames(inputName) {
    const cars = inputName
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name);
    const uniqueCarNames = new Set(cars);

    if (cars.some((name) => name.length === 0 || name.length > 5)) {
      throw new Error("[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.");
    }

    if (uniqueCarNames.size !== cars.length) {
      throw new Error("[ERROR] 자동차 이름은 중복될 수 없습니다.");
    }

    if (cars.every((name) => name.length === 0)) {
      throw new Error("[ERROR] 유효하지 않은 자동차 이름 입력 형식입니다.");
    }

    return cars;
  }

  parseAttemptCount(inputCnt) {
    const cnt = parseInt(inputCnt);

    if (!Number.isInteger(cnt) || cnt < 1) {
      throw new Error("[ERROR] 시도할 횟수는 양의 정수여야 합니다.");
    }

    if (inputCnt.includes('.')) {
      throw new Error("[ERROR] 실수는 입력 불가능합니다.");
    }

    if (String(cnt) !== inputCnt && !inputCnt.includes('.')) {
        throw new Error("[ERROR] 시도할 횟수는 숫자로만 구성된 양의 정수여야 합니다.");
    }

    return cnt;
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