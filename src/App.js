import * as MissionUtils from '@woowacourse/mission-utils';
import Car from './Car.js';


class App {
  async run() {

    const carNamesInput = await this.getCarNames();
    const carNames = this.parseAndValidateCarNames(carNamesInput)    

    const tryCountInput = await this.getTryCount();
    const tryCount = this.parseAndValidateTryCount(tryCountInput);
  
    const cars = carNames.map((name) => new Car(name));  
    
    this.#runRace(cars, tryCount);

    const winnerNames = this.#findWinners(cars);
    this.#printWinners(winnerNames);
  
  }

  async getCarNames() {
    const input = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)"
    );
    return input;
  }

  async getTryCount() {
    const input = await MissionUtils.Console.readLineAsync(
      "시도할 회수는 몇회인가요?"
    );
    return input;
  }

  parseAndValidateCarNames(input) {
    
    const names = input.split(",").map((name) => name.trim());


    if (names.some((name) => name.length > 5)) {
      throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
    }


    if (names.some((name) => name.length === 0)) {
      throw new Error("[ERROR] 자동차 이름은 공백일 수 없습니다.");
    }


    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
      throw new Error("[ERROR] 자동차 이름은 중복될 수 없습니다.");
    }

    return names;
  }

  parseAndValidateTryCount(input) {
    const count = Number(input);

    if (isNaN(count)) {
      throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
    }

    return count;
  
  }

  #runRace(cars, tryCount) {
    MissionUtils.Console.print("\n실행 결과");

    for (let i = 0; i < tryCount; i++) {
      
      for (const car of cars) {
        car.move();
      }
      

      this.#printRoundResult(cars);

      MissionUtils.Console.print("");
    }
  }

  #printRoundResult(cars) {
    cars.forEach((car) => {
      const positionsString = '-'.repeat(car.getPosition());

      MissionUtils.Console.print(
        `${car.getName()} : ${positionsString}`
      );
    });
  };

  #findWinners(cars) {
    const positions = cars.map((car) => car.getPosition());
    const maxPosition = Math.max(...positions);
    const winners = cars.filter(
      (car) => car.getPosition() === maxPosition
    );
    return winners.map((winner) => winner.getName());
  }

  #printWinners(winnerNames) {
    const nameString = winnerNames.join(', ');
    MissionUtils.Console.print(
      `최종 우승자 : ${nameString}`
    );
  }
}

export default App;
