import { racingCarInputParser, isValidRacingCount } from "../src/parser.js";

describe("racingCarInputParser()", () => {
  test("쉼표 기준 이름 분리 성공", () => {
    const input = "pobi,woni,jun";
    const result = racingCarInputParser(input);
    expect(result).toEqual(["pobi", "woni", "jun"]);
  });

  test("양쪽 공백 제거 성공", () => {
    const input = " pobi , woni , jun ";
    const result = racingCarInputParser(input);
    expect(result).toEqual(["pobi", "woni", "jun"]);
  });

  test("이름이 없으면 예외처리", () => {
    const input = "pobi,,jun";
    expect(() => racingCarInputParser(input)).toThrow(
      "자동차 이름을 작성해주세요"
    );
  });

  test("자동차 이름 5자 초과 시 오류", () => {
    const input = "pobi,javaji";
    expect(() => racingCarInputParser(input)).toThrow(
      "자동차 이름의 길이는 5자 이하여야 합니다."
    );
  });

  test("입력값 1개시 정상작동 여부", () => {
    const input = "pobi";
    const result = racingCarInputParser(input);
    expect(result).toEqual(["pobi"]);
  });
});

describe("isValidRacingCount()", () => {
  test("정수 값 정상 통과", () => {
    expect(isValidRacingCount(5)).toBe(5);
  });

  test("0 입력 시 오류", () => {
    expect(() => isValidRacingCount("0")).toThrow("정확한 숫자를 입력해주세요");
  });

  test("음수 입력 시 오류", () => {
    expect(() => isValidRacingCount("-1")).toThrow(
      "정확한 숫자를 입력해주세요"
    );
  });

  test("소수 입력 시 오류", () => {
    expect(() => isValidRacingCount("1.2")).toThrow(
      "정확한 숫자를 입력해주세요"
    );
  });

  test("문자열 입력 시 오류(abc)", () => {
    expect(() => isValidRacingCount("abc")).toThrow(
      "정확한 숫자를 입력해주세요"
    );
  });

  test("문자 입력 시 오류(a)", () => {
    expect(() => isValidRacingCount("a")).toThrow("정확한 숫자를 입력해주세요");
  });

  test("빈 문자 입력 시 오류", () => {
    expect(() => isValidRacingCount("")).toThrow("정확한 숫자를 입력해주세요");
  });
});
