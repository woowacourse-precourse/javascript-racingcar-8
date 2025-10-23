import { Console } from "@woowacourse/mission-utils";

export const playRace = (raceNum, carList) => {
  for (let i = 0; i < raceNum; i++) {
    for (const key in carList) {
      //0에서 9 사이에서 무작위 값을 구하기
      //4 이상이면 전진 (+=1)
      const randomValue = Math.random() * 9;
      const moveForward = randomValue >= 4;
      carList[key] += moveForward ? 1 : 0;
    }
    printRace(carList);
  }
};

const printRace = (carList) => {
  for (const key in carList) {
    Console.print(`${key} : ${"-".repeat(carList[key])}`);
  }
};

// const ex = { carName: 0, carName2: 0, carName3: 0 };
// playRace(4, ex);
