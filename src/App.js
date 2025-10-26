import * as MissionUtils from "@woowacourse/mission-utils";

class App {
  async input() {
    const userInput = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const carNames = userInput.split(",");
    if (
      carNames.some((name) => name.trim().length > 5 || name.trim().length == 0)
    ) {
      throw new Error(
        "[ERROR] 자동차 이름은 1글자 이상, 5글자 이하로 입력해야 합니다."
      );
    } else if (new Set(carNames).size < 2) {
      throw new Error(
        "[ERROR] 중복되지 않는 자동차 이름을 최소 2개 이상 입력해야 합니다."
      );
    }
    return carNames;
  }

  async inputRaceRound() {
    const userInput = await MissionUtils.Console.readLineAsync(
      MESSAGE.inputRound
    );
    return userInput;
  }

  async run() {}
}

export default App;
