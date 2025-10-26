import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const carNames = await MissionUtils.Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    if (!carNames) {
      throw new Error("[ERROR] 입력값이 없습니다.");
    }

    const attemptCount = await MissionUtils.Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");

    const cars = this.createCars(carNames);

    MissionUtils.Console.print("\n실행 결과");
    await this.racing(cars, attemptCount);

    const winners = this.findWinner(cars);
    MissionUtils.Console.print(`최종 우승자 : ${winners}`);
  }

  async racing(cars, remain) {
    while (remain > 0) {
      await this.moveCars(cars);
      remain--;
    }
  }

  findWinner(cars) {
    let max = Math.max(...cars.map(car => car.score));
    let winners = cars.filter(car => car.score === max);
    return winners.map(car => car.name).join(', ');
  }

  async moveCars(cars) {
    let max_number = Math.pow(10, cars.length) - 1;
    let randomRacingResult = MissionUtils.Random.pickNumberInRange(0, max_number).toString();

    cars.forEach(car => {
      if (Number(randomRacingResult[car.number]) >= 4) car.score++;
    })

    MissionUtils.Console.print(`${cars.map(car => car.name + ' : ' + '-'.repeat(car.score)).join('\n')}\n`);
  }

  createCars(carNames) {
    const cars = [...new Set(carNames.split(','))].reduce((acc, name, i) => {
      name = name.trim();
      if (!name) return acc;
      if (name.length > 5) throw new Error("[ERROR] 이름이 너무 깁니다.");

      acc.push(new Car(name, i));
      return acc;
    }, []);

    if (cars.length <= 1) throw new Error("[ERROR] 경주할 자동차가 1대 이상이어야 합니다.");

    return cars;
  }
}

class Car {
  constructor(name, number) {
    this.name = name;
    this.number = number;
    this.score = 0;
  }
}

export default App;
export { Car };
