import { Console, Random } from "@woowacourse/mission-utils";
import { printRace } from "./console";

// 시도 횟수만큼 {경주 진행 & 경주 결과 출력}을 반복
export const playRace = (raceNum, carList) => {
  for (let i = 0; i < raceNum; i++) {
    playOneRace(carList);
    printOneRace(carList);
  }
};

// 경주를 1회 진행합니다.
const playOneRace = (carList) => {
  for (const key in carList) {
    const randomValue = Random.pickNumberInRange(0, 9);
    if (randomValue >= 4) {
      carList[key] += 1;
    }
  }
};

// 이번 경주의 결과를 출력합니다.
const printOneRace = (carList) => {
  for (const key in carList) {
    printRace(key, carList[key]);
  }
  Console.print("\n");
};
