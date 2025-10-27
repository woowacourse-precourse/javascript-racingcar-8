import { Console, Random } from "@woowacourse/mission-utils";
class App {
  async run() {
    const userInput = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const carNames = userInput.split(",").map((name) => name.trim());

    const tryCountInput = await Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );
    const tryCount = parseInt(tryCountInput, 10);

    const positions = {};
    carNames.forEach((name) => {
      if (name.length > 5) {
        throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
      }
      positions[name] = 0;
    });

    Console.print("\n실행 결과");
    for (let i = 0; i < tryCount; i++) {
      carNames.forEach((name) => {
        const move = Math.floor(Random.pickNumberInRange(0, 10));

        if (move >= 4) {
          positions[name] += 1;
        }

        Console.print(`${name} : ${"-".repeat(positions[name])}`);
      });
      Console.print("");
    }

    const maxMove = Math.max(...Object.values(positions));
    const winners = Object.keys(positions).filter(
      (name) => positions[name] === maxMove
    );
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
  }
}

export default App;
