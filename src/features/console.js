import { Console } from "@woowacourse/mission-utils";
import { MESSAGE } from "../message.js";

// 입출력 기능을 수행함
export const askCarNames = async () => {
  const carNames = await Console.readLineAsync(MESSAGE.INPUT_CAR_NAMES);
  return carNames;
};

export const askRaceCount = async () => {
  const raceNumInput = await Console.readLineAsync(MESSAGE.INPUT_RACE_COUNT);
  return raceNumInput;
};

export const printResultTitle = async () => {
  Console.print(MESSAGE.RESULT_TITLE);
};

export const printWinner = (winner) => {
  const winnerStr = winner.join(", ");
  Console.print(`최종 우승자 : ${winnerStr}`);
};

export const printRace = (name, score) => {
  Console.print(`${name} : ${"-".repeat(score)}`);
};
