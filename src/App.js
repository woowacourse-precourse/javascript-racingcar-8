import { MissionUtils } from "@woowacourse/mission-utils";

class App {
  async run() {
    let carNamesInput = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );

    const carNames = carNamesInput.split(",").map((item) => item.trim());

    let raceCount = await MissionUtils.Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );

    MissionUtils.Console.print(`결과 : ${carNames}`);
  }
}

export default App;
