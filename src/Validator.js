import { Console } from "@woowacourse/mission-utils";
import { MAX_CAR_NAME_LENGTH, MIN_NUMBER_OF_ROUNDS } from "./constants.js";

export class Validator {
  static validateInputString(inputStr) {
    if (inputStr === undefined || inputStr === null || inputStr.trim() === "") {
      throw new Error(`[ERROR] 입력이 되지 않았습니다.`);
    }
  }

  static validateInputNumber(inputStr) {
    this.validateInputString(inputStr);
    if (isNaN(Number(inputStr.trim()))) {
      throw new Error(`[ERROR] 유효한 숫자를 입력해주세요.`);
    }
  }

  static #isUniqueCarNames(carNamesArr) {
    const carNamesSet = new Set([...carNamesArr]);
    if (carNamesArr.length !== carNamesSet.size) {
      throw new Error(`[ERROR] 자동차 이름은 중복되지 않아야 합니다.`);
    }
  }

  static #isValidCarName(carName) {
    if (carName.length <= 0) {
      throw new Error(`[ERROR] 자동차 이름은 빈 문자열일 수 없습니다.`);
    } else if (carName.length > MAX_CAR_NAME_LENGTH) {
      throw new Error(
        `[ERROR] 자동차 이름의 길이는 ${MAX_CAR_NAME_LENGTH}글자를 넘을 수 없습니다.`
      );
    }
  }

  static validateCarNames(carNames) {
    this.#isUniqueCarNames(carNames);
    for (let name of carNames) {
      this.#isValidCarName(name);
    }
  }

  static validateNumberOfRounds(rounds) {
    if (rounds < MIN_NUMBER_OF_ROUNDS) {
      throw new Error(
        `[ERROR] 경기 횟수는 최소 ${MIN_NUMBER_OF_ROUNDS} 이상이여야 합니다.`
      );
    }
  }
}
