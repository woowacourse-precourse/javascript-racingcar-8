import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const carNames = await this.getCarNames();
    const tryCount = await this.getTryCount();
    
    this.playRace(carNames, tryCount);
    const winners = this.findWinners(carNames);
    this.printWinners(winners);
  }

  async getCarNames() {
    const input = await MissionUtils.Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    const carNames = input.split(",").map(name => name.trim());
    
    this.validateCarNames(carNames);
    
    return carNames;
  }

  validateCarNames(carNames) {
    if (carNames.some(name => name === "")) {
      throw new Error("[ERROR] 자동차 이름은 빈 문자열일 수 없습니다.");
    }
    if (carNames.some(name => name.length > 5)) {
      throw new Error("[ERROR] 자동차 이름은 5자 이하여야 합니다.");
    }
  }

  async getTryCount() {
    const input = await MissionUtils.Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
    const tryCount = parseInt(input, 10);
    
    this.validateTryCount(tryCount);
    
    return tryCount;
  }

  validateTryCount(tryCount) {
    if (isNaN(tryCount) || tryCount <= 0) {
      throw new Error("[ERROR] 시도할 횟수는 1 이상의 숫자여야 합니다.");
    }
  }

  playRace(carNames, tryCount) {
    this.carsPosition = {};
    carNames.forEach(name => {
      this.carsPosition[name] = 0;
    });

    MissionUtils.Console.print("\n실행 결과");

    for (let i = 0; i < tryCount; i++) {
      carNames.forEach(name => {
        if (this.shouldMoveForward()) {
          this.carsPosition[name]++;
        }
      });
      this.printCurrentPositions(carNames);
    }
  }

  shouldMoveForward() {
    const randomValue = MissionUtils.Random.pickNumberInRange(0, 9);
    return randomValue >= 4;
  }

  printCurrentPositions(carNames) {
    carNames.forEach(name => {
      const positionStr = "-".repeat(this.carsPosition[name]);
      MissionUtils.Console.print(`${name} : ${positionStr}`);
    });
    MissionUtils.Console.print("");
  }

  findWinners(carNames) {
    const maxPosition = Math.max(...carNames.map(name => this.carsPosition[name]));
    return carNames.filter(name => this.carsPosition[name] === maxPosition);
  }

  printWinners(winners) {
    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }
}

export default App;
