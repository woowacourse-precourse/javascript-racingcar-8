import InputView from "./InputView.js";
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    Console.print('--- 1단계 입력 가능 테스트 ---');

    // 1. InputView의 함수를 호출하고, await로 기다림.
    const carNamesString = await InputView.readCarNames();

    // 2. 입력이 잘 되었는지 확인
    Console.print(`[확인] 자동차 이름: ${carNamesString}`);

    // 3. InputView의 두 번째 함수를 호출하고, await로 기다림.
    const tryCountString = await InputView.readTryCount();

    // 4. 입력이 잘 되었는지 확인.
    Console.print(`[확인] 시도 횟수: ${tryCountString}`);

    Console.print('--- 1단계 테스트 완료 ---');
  }
}

export default App;
