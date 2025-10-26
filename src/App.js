import { Console, Random } from "@woowacourse/mission-utils";

class App {
  async run() {
    const s = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const tries = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
    const n = Number(tries);

    this.validateTryCount(n);
    this.validateCarNames(s);

    const cars = s.split(",");
    const carMap = new Map();
    for (const carName of cars) carMap.set(carName, 0);

    Console.print("\n실행 결과");
    for (let i = 0; i < n; i++) {
      this.runOneRace(carMap);
      this.printResult(carMap);
    }

    const winners = this.findWinners(carMap);
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }

  findWinners(carMap) {
    const maxCnt = Math.max(...carMap.values());
    const winners = [];
    carMap.forEach((cnt, carName)=> {
      if (cnt === maxCnt) winners.push(carName);
    });
    return winners;
  }

  createDash(cnt) {
    let temp = "";
    for (let i = 0; i < cnt; i++) temp += "-";
    return temp;
  }

  printResult(carMap) {
    carMap.forEach((cnt, carName) => {
      let dash = this.createDash(cnt);
      Console.print(`${carName} : ${dash}`);
    });
    Console.print("");
  }

  runOneRace(carMap) {
    carMap.forEach((cnt, carName) => {
      const num = Random.pickNumberInRange(0, 9);
      if (num >= 4) carMap.set(carName, cnt + 1);
    });
  }

  validateCarNames(s) {
    const cars = s.split(",");

    for (const carName of cars) {
      if (carName.length > 5 || carName.length < 1) {
        throw new Error("[ERROR] 자동차 이름이 비어있거나 5자를 초과했습니다.");
      }
    }
  }

  validateTryCount(n) {
    if (isNaN(n) || !Number.isInteger(n) || n < 1) {
      throw new Error("[ERROR] 시도 횟수는 1 이상의 정수여야 합니다.");
    }
  }
}

export default App;
