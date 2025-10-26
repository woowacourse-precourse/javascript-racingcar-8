import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const s = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    const n = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
    this.validateTryCount(n);
    this.validateCarNames(s);
  }
  
  validateCarNames(s) {
    const cars = s.split(',');

    for (const carName of cars) {
      if (carName.length > 5 || carName.length < 1) {
        throw new Error("[ERROR] 자동차 이름이 비어있거나 5자를 초과했습니다.");
      }
    }
  }
  validateTryCount(n) {
    let t = Number(n);
    if (isNaN(t) || !Number.isInteger(t) || t < 1) {
      throw new Error("[ERROR] 시도 횟수는 1 이상의 정수여야 합니다.");
    }
  }
}



export default App;
