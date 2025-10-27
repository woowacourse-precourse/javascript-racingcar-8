import { MissionUtils } from "@woowacourse/mission-utils";
import { parseNameWithVerify, parseNumberWithVerify } from "./utils/parseWithVerify.js";
import { getWinner, racing } from "./utils/race.js";

class App {
  async run() {
    const Console = MissionUtils.Console;

    const input = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
    );
    const names = parseNameWithVerify(input);
    const countInput = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
    const count = parseNumberWithVerify(countInput);

    Console.print('\n실행 결과');
    
    const finalResult = racing(names, count);
    const winner = getWinner(finalResult);

    Console.print(`최종 우승자 : ${winner}`);
  }
}

export default App;
