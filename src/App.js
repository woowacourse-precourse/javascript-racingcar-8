import { Console, Random } from "@woowacourse/mission-utils";

class App {
  async run() {
    const carNames = await this.readCarNames();
    const tryCount = await this.readTryCount();

    const positions = this.initializePositions(carNames);
    this.playRace(carNames, tryCount, positions);
    this.printWinners(positions);
  }

  async readCarNames() {
    const userInput = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const carNames = userInput.split(",").map((name) => name.trim());
    this.validateCarNames(carNames);
    return carNames;
  }

  validateCarNames(carNames) {
    carNames.forEach((name) => {
      if (name.length > 5) {
        throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
      }
      if (name === "") {
        throw new Error("[ERROR] 자동차 이름은 빈 칸일 수 없습니다.");
      }
    });
  }

  async readTryCount() {
    const tryCountInput = await Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );
    return parseInt(tryCountInput, 10);
  }

  initializePositions(carNames) {
    const positions = {};
    carNames.forEach((name) => {
      positions[name] = 0;
    });
    return positions;
  }

  playRace(carNames, tryCount, positions) {
    Console.print("\n실행 결과");
    for (let i = 0; i < tryCount; i++) {
      this.playRound(carNames, positions);
      Console.print("");
    }
  }

  playRound(carNames, positions) {
    carNames.forEach((name) => {
      const move = Math.floor(Random.pickNumberInRange(0, 10));

      if (move >= 4) {
        positions[name] += 1;
      }

      Console.print(`${name} : ${"-".repeat(positions[name])}`);
    });
  }

  printWinners(positions) {
    const maxMove = Math.max(...Object.values(positions));
    const winners = Object.keys(positions).filter(
      (name) => positions[name] === maxMove
    );
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }
}

export default App;
