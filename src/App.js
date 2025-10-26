import { Console, MissionUtils } from "@woowacourse/mission-utils";

export class App {
  async run() {
    try {
      const PLAYER_INPUT = await Console.readLineAsync(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );
      const PARSED_INPUT = this.parseInput(PLAYER_INPUT);
      const PLAY_COUNT_INPUT = await Console.readLineAsync(
        "시도할 횟수는 몇 회인가요?(최대 10회 가능)\n"
      );
      Console.print(`최종 우승자 : ${RESULT}`);
    } catch (err) {
      Console.print(err.message);
      throw err;
    }
  }
  parseInput(PLAYER_INPUT) {
    const INPUT_SPLIT = PLAYER_INPUT.split(",");
    return INPUT_SPLIT;
  }
}
export default App;
