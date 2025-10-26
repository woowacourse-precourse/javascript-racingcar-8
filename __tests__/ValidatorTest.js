import Validator from '../src/Validator';

describe('Validator 테스트', () => {
  describe("validateCarNames: 자동차 이름 유효성 검사", () => {
    test("입력값이 null 또는 undefined인 경우 오류를 발생시킨다", () => {
      expect(() => Validator.validateCarNames(null)).toThrow(
        "[ERROR] 잘못된 입력입니다."
      );
      expect(() => Validator.validateCarNames(undefined)).toThrow(
        "[ERROR] 잘못된 입력입니다."
      );
    });

    test(", 이외의 특수 문자가 포함된 경우 오류를 발생시킨다", () => {
      expect(() => Validator.validateCarNames("pobi!@#")).toThrow(
        "[ERROR] 잘못된 입력입니다."
      );
    });

    test("하나의 자동차 이름이 5자를 초과하는 경우 오류를 발생시킨다", () => {
      expect(() => Validator.validateCarNames("pobi,javaji")).toThrow(
        "[ERROR] 자동차 이름 길이 조정이 필요합니다."
      );
    });

    test("정상적인 입력값에 대해서는 오류를 발생시키지 않는다", () => {
      expect(() => Validator.validateCarNames("pobi,woni,jun")).not.toThrow();
    });
  });

  describe("validateAttempts: 시도 횟수 유효성 검사", () => {
    test("음수가 포함된 경우 오류를 발생시킨다", () => {
      expect(() => Validator.validateAttempts("-1")).toThrow(
        "[ERROR] 음수는 허용되지 않습니다."
      );
    });

    test("숫자가 아닌 문자가 포함된 경우 오류를 발생시킨다", () => {
      expect(() => Validator.validateAttempts("a")).toThrow(
        "[ERROR] 숫자로 입력해야 합니다."
      );
    });

    test("정상적인 입력값에 대해서는 오류를 발생시키지 않는다", () => {
      expect(() => Validator.validateAttempts("5")).not.toThrow();
    });
  });
});
