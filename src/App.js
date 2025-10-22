import { MissionUtils } from "@woowacourse/mission-utils";
class App {
  async run() {
    let inputName = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n"
    );

    let inputCnt = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요? \n"
    );

    let cars = inputName
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name);

    let cnt = parseInt(inputCnt);
    const carCount = cars.length;
    let carsDistances = Array.from({ length: carCount }, () => 0);

    MissionUtils.Console.print(`실행 결과`);

    for (let i = 0; i < cnt; i++) {
      for (let j = 0; j < carCount; j++) {
        const randomNumber = MissionUtils.Random.pickNumberInRange(0, 9);

        if (randomNumber >= 4) {
          carsDistances[j] += 1;
        }

        let distance = "-".repeat(carsDistances[j]);

        MissionUtils.Console.print(`${cars[j]} : ${distance}`);
      }
      MissionUtils.Console.print("");
    }

    const winners = this.getWinners(cars, carsDistances);
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);

    if (cars.some((name) => name.length > 5 || name.length === 0)) {
      throw new Error("[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.");
    }

    if (!Number.isInteger(cnt) || cnt < 1) {
      throw new Error("[ERROR] 시도할 횟수는 양의 정수여야 합니다.");
    }
  }

  getWinners(cars, carsDinstances) {
    const maxDistance = Math.max(...carsDinstances);
    return cars.filter((_, idx) => carsDinstances[idx] === maxDistance);
  }
}

export default App;
