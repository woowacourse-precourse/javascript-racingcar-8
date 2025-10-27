import { MissionUtils } from "@woowacourse/mission-utils";

// 변수명이 안모여있는 것은 괜찮을까?
class App {
  async run() {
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

    MissionUtils.Console.print("\n실행 결과");

    const distanceMap = new Map();

    for (var i = 0; i < attempts; i++) {
      carNames.forEach((carName) => {
        this.updateDistance(distanceMap, carName);
      });

      this.printDistance(distanceMap);
    }

    const winners = this.getWinners(distanceMap);

    MissionUtils.Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }

  validateCarNames(carNames) {
    const result = [];

    for (const carName of carNames) {
      const trimmedCarName = carName.trim();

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

  canMove() {
    const randomNumber = MissionUtils.Random.pickNumberInRange(0, 9);

    if (randomNumber >= 4) {
      return true;
    } else {
      return false;
    }
  }

  updateDistance(distanceMap, carName) {
    const canMove = this.canMove();

    if (!distanceMap.has(carName)) {
      distanceMap.set(carName, 0);
    }

    if (canMove) {
      distanceMap.set(carName, distanceMap.get(carName) + 1);
    }
  }

  printDistance(distanceMap) {
    distanceMap.forEach((distance, carName) => {
      MissionUtils.Console.print(`${carName} : ${"-".repeat(distance)}`);
    });

    MissionUtils.Console.print("\n");
  }

  getWinners(distanceMap) {
    const winnerInfo = { distance: 0, winners: [] };

    distanceMap.forEach((distance, carName) => {
      if (distance > winnerInfo.distance) {
        winnerInfo.distance = distance;
        winnerInfo.winners = [carName];
      } else if (distance === winnerInfo.distance) {
        winnerInfo.winners.push(carName);
      }
    });

    return winnerInfo.winners;
  }
}

export default App;
