import { Random, Console } from "@woowacourse/mission-utils";

class App {
  constructor() { 
    this.cars = [];
    this.carsRaceProgress = [];
  }
  async run() {

  }
  carNameSplitter(carNames) { 
    const cars = carNames.split(",");
    for (const car of cars) { 
      if (car.length > 5) { 
        throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
      }
    }
    return cars;
  }
  doRace() { 
    for (let i = 0; i < this.carsRaceProgress.length; i++) { 
      if (Random.pickNumberInRange(0, 9) >= 4) { 
        // 0에서 9 사이에서 무작위 값을 구한 후 무작위 값이 4 이상일 경우 자동차는 전진
        this.carsRaceProgress[i].push('-');
      }
    }
    this.printRaceRound();
    Console.print('\n');
  }
  printRaceRound() { 
    for (let i = 0; i < this.cars.length; i++) { 
      Console.print(`${this.cars[i]} : ${this.carsRaceProgress[i]}\n`);
    }
  }
}

export default App;
