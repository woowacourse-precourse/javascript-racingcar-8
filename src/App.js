import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const carNames = await MissionUtils.Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    if (!carNames) {
      throw new Error("[ERROR] 입력값이 없습니다.");
    }

    const attemptCount = await MissionUtils.Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");

    const cars = this.createCars(carNames);

    // TODO: 레이싱 시작
    // TODO: 결과 출력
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
