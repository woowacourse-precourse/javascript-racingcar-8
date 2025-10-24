import { MESSAGE, ERROR } from "../message.js";
/**
 * 1. 사용자로부터 시도할 경주 횟수를 입력 받음
 * 2. 입력값이 숫자인지 검사
 * 3. 값을 반환
 * @returns {number} 시도할 횟수
 */
export const getRaceNum = async () => {
  const raceNum = await Console.readLineAsync(MESSAGE.INPUT_RACE_COUNT);
  if (Number.isNaN(raceNum)) throw new Error(ERROR.NOT_NUMBER);

  return raceNum;
};
