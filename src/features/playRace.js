import { Console, Random } from "@woowacourse/mission-utils";

/**
 *
 * @param {*} raceNum - Number / 경주 시도 횟수
 * @param {*} carList - Object / key: 차 이름, value: 전진 점수(0에서 시작)
 * @feature  경주 실행하며 점수 업데이트 및 출력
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
