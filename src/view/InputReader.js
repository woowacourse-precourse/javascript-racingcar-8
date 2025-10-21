import { Console } from "@woowacourse/mission-utils";

class InputReader {
  async readCarsName() {
    try {
      const input = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
      return input;
    } catch (error) {
      throw new Error("[ERROR] 사용자 입력을 받는데 실패했습니다.\n");
    }
  }

  async readTrialCount() {
    try {
      const input = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
      return input;
    } catch (error) {
      throw new Error("[ERROR] 사용자 입력을 받는데 실패했습니다.\n");
    }
  }
}

export default InputReader;
