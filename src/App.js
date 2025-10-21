import { MissionUtils } from "@woowacourse/mission-utils";
class App {
  async run() {
    let input = await MissionUtils.Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n"
    );

    let cars = input
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name);

    if (cars.some((name) => name.length > 5 || name.length === 0)) {
      throw new Error("[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.");
    }
    
  }
}

export default App;
