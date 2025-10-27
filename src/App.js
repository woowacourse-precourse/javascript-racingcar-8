import { MissionUtils } from "@woowacourse/mission-utils";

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
}

export default App;
