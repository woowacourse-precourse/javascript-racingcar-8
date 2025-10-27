import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    let inputCarName = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    const carNames = inputCarName.split(',')

    Console.print(carNames);
  }
}
export default App;
