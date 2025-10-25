import { Console, Random } from "@woowacourse/mission-utils";
import { MESSAGE } from "../message";

/**
 *
 * 1. 경주를 실행합니다. 실행 과정에서 carList의 점수를 업데이트 합니다.
 * 2. 경주 결과를 출력합니다.
 * 3. 시도 횟수만큼 1,2를 반복합니다.
 * @param {Number} raceNum
 * @param {Object<string,number>} carList
 */
export const playRace = (raceNum, carList) => {
  for (let i = 0; i < raceNum; i++) {
    playOneRace(carList);
    printRace(carList);
  }
};

const playOneRace = (carList) => {
  for (const key in carList) {
    const randomValue = Random.pickNumberInRange(0, 9);
    if (randomValue >= 4) {
      carList[key] += 1;
    }
  }
};

const printRace = (carList) => {
  for (const key in carList) {
    Console.print(`${key} : ${"-".repeat(carList[key])}`);
  }
  Console.print("\n");
};
