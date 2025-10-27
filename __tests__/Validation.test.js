import { validateCarNames, validateTryCount } from "../src/Validation.js";
import { ERROR_MESSAGES } from "../src/Constants.js";

describe("유효성 검사 테스트", () => {
  describe("자동차 이름 (validateCarNames)", () => {
    test("이름이 5자를 초과하면 에러를 발생시킨다.", () => {
      const input = "pobi, pbiwoni, woni";
      expect(() => validateCarNames(input)).toThrow(
        ERROR_MESSAGES.INVALID_CAR_NAME_LENGTH
      );
    });

    test("이름이 공백이거나 비어있으면 에러를 발생시킨다.", () => {
      const input = "pobi,,woni";
      expect(() => validateCarNames(input)).toThrow(
        ERROR_MESSAGES.EMPTY_CAR_NAME
      );
    });

    test("이름에 공백이 포함된 경우 공백을 제거한 배열을 반환한다.", () => {
      const input = " pobi , woni, jun ";
      const expected = ["pobi", "woni", "jun"];
      expect(validateCarNames(input)).toEqual(expected);
    });

    test("정상적인 이름을 입력하면 이름 배열을 반환한다.", () => {
      const input = "pobi,woni,jun";
      const expected = ["pobi", "woni", "jun"];
      expect(validateCarNames(input)).toEqual(expected);
    });
  });

  describe("시도할 횟수 (validateTryCount)", () => {
    test("숫자가 아닌 값을 입력하면 에러를 발생시킨다.", () => {
      const input = "abc";
      expect(() => validateTryCount(input)).toThrow(
        ERROR_MESSAGES.INVALID_TRY_COUNT_NOT_A_NUMBER
      );
    });

    test("1 미만의 숫자를 입력하면 에러를 발생시킨다.", () => {
      const input = "0";
      expect(() => validateTryCount(input)).toThrow(
        ERROR_MESSAGES.INVALID_TRY_COUNT_MINIMUM
      );
    });

    test("정상적인 숫자를 입력하면 해당 숫자를 반환한다.", () => {
      const input = "5";
      expect(validateTryCount(input)).toBe(5);
    });

    test("소수를 입력하면 에러를 발생시킨다.", () => {
      const input = "1.5";
      expect(() => validateTryCount(input)).toThrow(
        ERROR_MESSAGES.INVALID_TRY_COUNT_NOT_A_NUMBER
      );
    });
  });
});