import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    const input = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n",
    );

    const carNames = input.split(",");
    const validatedCarNames = this.validateCarNames(carNames);

    console.log("validatedCarNames", validatedCarNames);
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
}

export default App;
