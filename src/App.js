import { Console, Random } from "@woowacourse/mission-utils";

class App {
  async run() {
    // 입력
    const carNames = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요. (이름은 쉼표(,) 기준으로 구분)"
    );
    const tryNum = await Console.readLineAsync("시도할 횟수는 몇 회인가요?");

    // 조건
    const carNamesArr = carNames.split(","); // [a,b,c]
    const fiveCount = carNamesArr.some((name) => name.length > 5);
    if (fiveCount) {
      throw new Error("[ERROR] 자동자 이름은 5자 이하로 작성해주세요");
    }

    Console.print("실행 결과");

    let movePosition = carNamesArr.map(() => 0);
    for (let i = 0; i < Number(tryNum); i++) {
      carNamesArr.forEach((name, index) => {
        let randomNum = Random.pickNumberInRange(0, 9);
        if (randomNum >= 4) movePosition[index] += 1;
        Console.print(`${name} : ${"-".repeat(movePosition[index])}`);
      });
    }

    Console.print(" ");
  }
}

export default App;
