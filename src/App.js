import { Random, Console } from "@woowacourse/mission-utils";

class App {
  constructor() { 
    this.cars = [];
    this.carsRaceProgress = [];
  }
  async run() {
    const carNames = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    this.cars = this.carNameSplitter(carNames);
    this.carsRaceProgress = new Array(this.cars.length).fill().map(_ => []);
    const round = Number(await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n"));
    Console.print("");
    
    if (!Number.isInteger(round)) { 
      throw new Error("[ERROR] 올바른 정수를 입력해주세요.");
    }

    Console.print("실행 결과");
    for (let i = 0; i < round; i++) { 
      this.doRace();
    }

    // 모든 라운드가 끝난 뒤, 최종 우승자를 출력한다.
    this.printRaceWinner();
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
    Console.print("");
  }
  printRaceRound() { 
    for (let i = 0; i < this.cars.length; i++) { 
      Console.print(`${this.cars[i]} : ${this.carsRaceProgress[i].join("")}`);
    }
  }
  printRaceWinner() { 
    // 최종 우승 자동차의 위치 farthestProgress
    let farthestProgress = 0;
    // 최종 우승 자동차(들)의 index 저장할 배열 winnerList
    const winnerList = [];
    
    for (let i = 0; i < this.carsRaceProgress.length; i++) { 
      const pos = this.carsRaceProgress[i].length;
      if (pos > farthestProgress) {
        farthestProgress = pos;
        winnerList.length = 0;
        winnerList.push(i);
      } else if (pos === farthestProgress) { 
        winnerList.push(i);
      }
    }

    Console.print(`최종 우승자 : ${winnerList.map((_, i) => this.cars[i]).join(", ")}\n`);
  }
}

export default App;
