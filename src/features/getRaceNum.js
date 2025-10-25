import { ERROR } from "../message.js";
import { askRaceCount } from "./console.js";

export const getRaceNum = async () => {
  const raceNumInput = await askRaceCount();

  // 유효성 검사 (양의 정수인지)
  const raceNum = Number(raceNumInput);
  const isPositiveInt = /^[1-9]\d*$/;
  if (!isPositiveInt.test(raceNum)) {
    throw new Error(ERROR.INVALID_NUMBER);
  }

  return raceNum;
};
