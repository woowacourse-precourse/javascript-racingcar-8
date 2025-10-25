import { Console } from "@woowacourse/mission-utils";
import { MESSAGE, ERROR } from "../message.js";
import { askCarNames } from "./console.js";

/**
 * 1. 사용자로부터 경주할 자동차 이름을 입력받아
 * 2. 쉼표(,) 기준으로 분리하여 carListArray 생성
 * 3. 각 자동차의 초기 점수를 0으로 설정한 객체를 반환
 * @returns {Object<string,number>} 자동차 이름 & 점수 (예: {car1: 0, car2: 0})
 */
export const getCarList = async () => {
  const carNames = await askCarNames();

  const carListArray = carNames.split(",");
  const carListObject = initCarScores(carListArray);

  return carListObject;
};

/**
 * 1. 자동차 이름 배열을 입력받아 각 이름의 유효성을 검사
 * 2. 각 자동차의 초기 점수를 0으로 설정한 객체를 반환
 * - 자동차 이름은 1자 이상 5자 이하여야 합니다.
 */
const initCarScores = (carListArray) => {
  const carListObject = {};

  carListArray.forEach((carName) => {
    if (carName.length < 1 || carName.length > 5)
      throw new Error(ERROR.NAME_LENGTH);
    carListObject[carName] = 0;
  });

  return carListObject;
};
