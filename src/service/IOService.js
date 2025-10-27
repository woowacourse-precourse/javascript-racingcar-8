import { Console } from "@woowacourse/mission-utils";
import { INPUT_MESSAGES } from "../constants/messages.js";

export const getCarNamesInput = async () => {
  const input = await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
  return input;
};

export const getTryCountInput = async () => {
  const input = await Console.readLineAsync(INPUT_MESSAGES.TRY_COUNT);
  return input;
};
