import { Console } from "@woowacourse/mission-utils";
import { getRandomResult } from "./getRandomResult.js";

export function getRaceResult(cars) {
  // 자동차 객체 {name :"a", results : []}

  cars.forEach((car) => {
    const randomValue = getRandomResult();
    if (randomValue == 1) {
      car.results.push("-");
    }
    Console.print(` ${car.name} : ${car.results.join("")}`);
  });
  Console.print("");
}
