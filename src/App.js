import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 입력
    Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요. (이름은 쉼표(,) 기준으로 구분"
    );
    Console.readLineAsync("시도할 횟수는 몇 회인가요?");
  }
}

export default App;
