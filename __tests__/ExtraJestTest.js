import { validateCarName, validateRounds } from "../src/utils/validate.js";
import { MissionUtils } from "@woowacourse/mission-utils";

describe("🏎️ 자동차 경주 추가 테스트", () => {
  describe("자동차 이름 검증", () => {
    test.each([
      ["pobi,woni", ["pobi", "woni"]],
      ["a,b,c", ["a", "b", "c"]],
    ])("'%s' 입력 시 %p 반환", (input, expected) => {
      expect(validateCarName(input)).toEqual(expected);
    });

    test("공백 포함되면 에러 발생", () => {
      expect(() => validateCarName("pobi,,jun")).toThrow(
        "자동차 이름은 1자 이상이어야 합니다."
      );
    });

    test("자동차 이름이 5자 초과 시 에러 발생", () => {
      expect(() => validateCarName("abcdef,pobi")).toThrow(
        "자동차 이름은 5자 이하이어야 합니다."
      );
    });

    test("중복된 이름 입력 시 에러 발생", () => {
      expect(() => validateCarName("pobi,pobi")).toThrow(
        "중복된 자동차 이름은 작성할 수 없습니다."
      );
    });
  });

  describe("시도 횟수 검증", () => {
    test.each([
      ["1", 1],
      ["3", 3],
      ["10", 10],
    ])("'%s' 입력 시 %i 반환", (input, expected) => {
      expect(validateRounds(input)).toBe(expected);
    });

    test.each(["0", "-1"])("음수 또는 0 입력 시 에러 발생", (input) => {
      expect(() => validateRounds(input)).toThrow(
        "시도할 횟수는 음수가 될 수 없습니다. 1 이상의 정수를 입력해주세요."
      );
    });

    test("소수 입력 시 에러 발생", () => {
      expect(() => validateRounds("3.5")).toThrow(
        "시도할 횟수는 소수가 될 수 없습니다. 1 이상의 정수를 입력해주세요."
      );
    });

    test("숫자가 아닌 값 입력 시 에러 발생", () => {
      expect(() => validateRounds("abc")).toThrow(
        "숫자가 아닌 값은 입력할 수 없습니다. 1 이상의 정수를 입력해주세요."
      );
    });
  });
});
