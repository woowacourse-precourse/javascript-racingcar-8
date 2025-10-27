import { Console, Random } from "@woowacourse/mission-utils";

class App {
  nameFiveLimit = (carNamesArr) => {
    const fiveCount = carNamesArr.some((name) => name.length > 5);
    if (fiveCount)
      throw new Error("[ERROR] 자동자 이름은 5자 이하로 작성해주세요");
  };

  carMove = (carNamesArr, movePosition) => {
    carNamesArr.forEach((name, index) => {
      let randomNum = Random.pickNumberInRange(0, 9);
      if (randomNum >= 4) movePosition[index] += 1;
      let positionString = "-".repeat(movePosition[index]);
      Console.print(`${name} : ${positionString}`);
    });
  };

  winnerSelect = (carNamesArr, movePosition) => {
    const maxPosition = Math.max(...movePosition);
    const winners = carNamesArr.filter(
      (_, index) => movePosition[index] === maxPosition
    );
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  };

  async run() {
    // 입력
    const carNames = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요. (이름은 쉼표(,) 기준으로 구분)"
    );
    const tryNum = await Console.readLineAsync("시도할 횟수는 몇 회인가요?");

    // 조건 1
    const carNamesArr = carNames.split(","); // [a,b,c]
    this.nameFiveLimit(carNamesArr);

    // 조건 2
    Console.print("실행 결과");

    let movePosition = carNamesArr.map(() => 0); //[0,0,0....]

    for (let i = 0; i < Number(tryNum); i++) {
      this.carMove(carNamesArr, movePosition);
      Console.print(" ");
    }

    // 조건 3
    this.winnerSelect(carNamesArr, movePosition);
  }
}

export default App;
