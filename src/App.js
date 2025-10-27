import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const { carNames, attempts, distanceMap } = await this.setUpGame();

    this.playRounds(carNames, attempts, distanceMap);

    this.announceWinners(distanceMap);
  }

  async setUpGame() {
    const carNamesInput = (
      await MissionUtils.Console.readLineAsync(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n",
      )
    ).split(",");

    const carNames = this.validateCarNames(carNamesInput);

    const attemptsInput = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n",
    );

    const attempts = this.validateAttempts(attemptsInput);

    const distanceMap = new Map();
    carNames.forEach((name) => distanceMap.set(name, 0));

    return { carNames, attempts, distanceMap };
  }

  validateCarNames(carNames) {
    const result = [];

    for (const carName of carNames) {
      const trimmedCarName = carName.trim();

      if (result.includes(trimmedCarName)) {
        throw new Error(
          `[ERROR] 중복된 자동차 이름이 있습니다: ${trimmedCarName}`,
        );
      }

      if (trimmedCarName.length === 0) {
        throw new Error(
          "[ERROR] 각 자동차 이름은 1자 이상 5자 이하여야 합니다.",
        );
      }

      if (trimmedCarName.length > 5) {
        throw new Error(
          "[ERROR] 각 자동차 이름은 1자 이상 5자 이하여야 합니다.",
        );
      }

      result.push(trimmedCarName);
    }

    if (result.length < 2) {
      throw new Error(
        "[Error] 게임을 위해서 2대 이상의 자동차 이름을 입력해주세요.",
      );
    }

    return result;
  }

  validateAttempts(attempts) {
    const validatedAttempts = Number(attempts);

    if (isNaN(validatedAttempts) || validatedAttempts < 1) {
      throw new Error("[ERROR] 시도할 횟수는 1 이상의 정수여야 합니다.");
    }

    return validatedAttempts;
  }

  playRounds(carNames, attempts, distanceMap) {
    MissionUtils.Console.print("\n실행 결과");

    for (let i = 0; i < attempts; i++) {
      carNames.forEach((carName) => {
        this.updateDistance(distanceMap, carName);
      });

      this.printRoundResult(distanceMap);
    }
  }

  updateDistance(distanceMap, carName) {
    const canMove = MissionUtils.Random.pickNumberInRange(0, 9) >= 4;

    if (canMove) {
      distanceMap.set(carName, distanceMap.get(carName) + 1);
    }
  }

  printRoundResult(distanceMap) {
    distanceMap.forEach((distance, carName) => {
      MissionUtils.Console.print(`${carName} : ${"-".repeat(distance)}`);
    });

    MissionUtils.Console.print("\n");
  }

  announceWinners(distanceMap) {
    const winners = this.getWinners(distanceMap);

    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }

  getWinners(distanceMap) {
    let maxDistance = 0;
    const winners = [];

    distanceMap.forEach((distance, carName) => {
      if (distance > maxDistance) {
        maxDistance = distance;
        winners.length = 0;
        winners.push(carName);
      } else if (distance === maxDistance) {
        winners.push(carName);
      }
    });

    return winners;
  }
}

export default App;
