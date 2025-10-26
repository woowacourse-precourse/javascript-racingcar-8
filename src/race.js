import { MissionUtils } from "@woowacourse/mission-utils";

export const runRace = (racingCars, racingCount) => {
  for (let i = 0; i < racingCount; i++) {
    racingCars.forEach((racingCar) => {
      racingCar.move();
      const positionMark = "-".repeat(racingCar.getPosition());
      MissionUtils.Console.print(`${racingCar.getName()} : ${positionMark}`);
    });
    MissionUtils.Console.print("");
  }
};
