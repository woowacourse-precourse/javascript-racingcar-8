import { Console } from "@woowacourse/mission-utils";
import { getRaceResult } from "./getRaceResult.js";
import { getWinner } from "./getWinner.js";
import { catchError } from "./catchError.js";
import { catchTryError } from "./catchTryError.js";

class App {
  async run() {
    const input = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)"
    );
    catchError(input);

    const tryN = await Console.readLineAsync("시도할 횟수는 몇 회인가요?");
    catchTryError(tryN);

    const cars = input.split(",").map((name) => ({
      name: name.trim(),
      results: [],
    }));

    for (let i = 0; i < tryN; i++) {
      getRaceResult(cars);
    }

    Console.print(`최종 우승자 : ${getWinner(cars).map((car) => car.name)}`);
  }
}

export default App;
