import { Console, Random } from "@woowacourse/mission-utils";
class App {
  async run() {
    const INPUT_NAMES = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const NAMES = this.parseInput(INPUT_NAMES);
    this.validateNames(NAMES);
    const CAR_OBJECTS = NAMES.map((name) => ({ name, steps: 0 }));
    const INPUT_ATTEMPTS = await Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );
  }
  /**
   *
   * @param {String} input
   * @returns {Array} names
   */
  parseInput(input) {
    return input.split(",").map((name) => name.trim());
  }
}
export default App;
