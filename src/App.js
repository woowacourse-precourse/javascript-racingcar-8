import { Console } from "@woowacourse/mission-utils";
import inputValidator from "./utils/inputValidator";
class App {
  async run() {
    Console.print("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)");
    const input = await Console.readLineAsync();
    
    try {
      const carNames = inputValidator.validateCarName(input);
      Console.print(`자동차 목록: ${carNames.join(", ")}`);
    }catch(error) {
      Console.log(error.message);
    }
  }
}

export default App;
