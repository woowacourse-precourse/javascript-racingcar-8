import { Console } from "@woowacourse/mission-utils";
import { carsNameInputValidator, trialCountInputValidator } from "../controller/validator/validator.js";

class InputReader {
  async readCarsName() {
    try {
      const input = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
      if (!carsNameInputValidator(input))
        throw Error("[ERROR] 자동차 이름은 단어 한 개 또는 콤마로 연결된 단어들이어야 합니다.\n");
      return input;
    } catch (error) {
      throw error;
    }
  }

  async readTrialCount() {
    try {
      const input = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
      if (!trialCountInputValidator(input)) throw Error("[ERROR] 게임 횟수는 0보다 큰 정수여야 합니다.\n");
      return input;
    } catch (error) {
      throw error;
    }
  }
}

export default InputReader;
