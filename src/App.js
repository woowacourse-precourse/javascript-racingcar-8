import InputView from "./InputView.js";
import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    try {
      Console.print('--- 2단계 유효성 검사 테스트 ---');
  
      const carNamesString = await InputView.readCarNames();
      Console.print(`[확인] 자동차 이름: ${carNamesString}`);
  
      const tryCountString = await InputView.readTryCount();
      Console.print(`[확인] 시도 횟수: ${tryCountString}`);
  
      Console.print('--- 2단계 테스트 완료 ---');
    } catch (error) {
      // 에러 발생 시 이쪽으로 옴. -> [ERROR] 메시지 출력 후 종료
      Console.print(error.message);
      // error.message에 Validator에서 설정한 에러메시지들이 담겨있음.
    }
  }
}

export default App;
