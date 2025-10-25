import { Console } from "@woowacourse/mission-utils";
import { MESSAGE, ERROR } from "../message.js";
import { askRaceCount } from "./console.js";
/**
 * 1. 사용자로부터 시도할 경주 횟수를 입력 받음
 * 2. 입력값이 양의 정수인지 검사
 * 3. 값을 반환
 * @returns {number} 시도할 횟수
 */
export const getRaceNum = async () => {
  const raceNumInput = await askRaceCount();
  const raceNum = Number(raceNumInput);
  const isPositiveInt = /^[1-9]\d*$/;

  if (!isPositiveInt.test(raceNum)) {
    throw new Error(ERROR.INVALID_NUMBER);
  }

  return raceNum;
};
