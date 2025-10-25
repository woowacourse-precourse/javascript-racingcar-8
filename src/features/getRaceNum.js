import { ERROR } from "../message.js";
import { askRaceCount } from "./console.js";

export const getRaceNum = async () => {
  const raceNumInput = await askRaceCount();
  const IS_POSITIVE_INT = /^[1-9]\d*$/;

  // 유효성 검사 (양의 정수인지)
  const raceNum = Number(raceNumInput);
  if (!IS_POSITIVE_INT.test(raceNum)) {
    throw new Error(ERROR.INVALID_NUMBER);
  }

  return raceNum;
};
