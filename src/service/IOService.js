import { Console } from "@woowacourse/mission-utils";
import { INPUT_MESSAGES, OUTPUT_MESSAGES } from "../constants/messages.js";

export const getCarNamesInput = async () => {
  const input = await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
  return input;
};

export const getTryCountInput = async () => {
  const input = await Console.readLineAsync(INPUT_MESSAGES.TRY_COUNT);
  return input;
};

export const displayRoundResults = (cars) => {
  Console.print("\n");
  Console.print(OUTPUT_MESSAGES.RESULT_TITLE);
  cars.forEach((car) => {
    const progress = "-".repeat(car.position);
    Console.print(`${car.name} : ${progress}`);
  });
};

export const displayWinners = (winners) => {
  const winnerNames = winners.map((car) => car.name).join(", ");
  Console.print(`${OUTPUT_MESSAGES.WINNER_PREFIX}${winnerNames}`);
};
