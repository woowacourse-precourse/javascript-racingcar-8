import {Console} from "@woowacourse/mission-utils"
class App {
  async run() {
    //1.자동차의 이름과 시도 횟수 입력 메소드 호출
    const carNames = await this.getCarNames();
    const tryCount = await this.getTryCount();
  }

  async getCarNames(){
    //1.1 자동차 이름 입력받기
    Console.print("경주할 자동차 이름을 작성하세요.(이름은 쉼표(,)를 기준으로 구분)");
    const input = await Console.readLineAsync("");
    return input;
  }

  async getTryCount(){
    //1.2 시도 횟수 입력받기
    Console.print("시도할 횟수는 몇 회인가요?");
    const input = await Console.readLineAsync("");

    return input;
  }
}

export default App;
