import { Console, Random } from "@woowacourse/mission-utils";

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
