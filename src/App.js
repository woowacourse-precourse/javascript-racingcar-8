import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const carNames = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const attemptCount = await Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );

    Console.print("\n실행결과");
    Console.print(`자동차 이름: ${carNames}`);
    Console.print(`시도 횟수: ${attemptCount}`);
  }
}

export default App;
