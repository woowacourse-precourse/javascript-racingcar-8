import {
  validationCarNames,
  validationTryCount,
} from "../src/racing/Validator.js";

describe("Validator", () => {
  test("이름 검증: 정상", () => {
    expect(validationCarNames(["kwon", "jeong", "jun"])).toEqual([
      "kwon",
      "jeong",
      "jun",
    ]);
  });

  test("이름 검증: 빈 배열 또는 공백만 → 에러", () => {
    expect(() => validationCarNames([])).toThrow("[ERROR]");
    expect(() => validationCarNames(["  "])).toThrow("[ERROR]");
  });

  test("이름 검증: 중복 → 에러", () => {
    expect(() => validationCarNames(["jeong", "jeong"])).toThrow("[ERROR]");
  });

  test("이름 검증: 6자 이상 → 에러", () => {
    expect(() => validationCarNames(["jeong", "kwonjeong"])).toThrow("[ERROR]");
  });

  test("이름 검증: 특수문자 포함 → 에러", () => {
    expect(() => validationCarNames(["kw!on", "jeong"])).toThrow("[ERROR]");
  });

  test("시도 횟수: 자연수 OK", () => {
    expect(validationTryCount("5")).toBe(5);
    expect(validationTryCount(" 7 ")).toBe(7);
  });

  test("시도 횟수: 0, 음수, 실수, 문자 → 에러", () => {
    expect(() => validationTryCount("0")).toThrow("[ERROR]");
    expect(() => validationTryCount("-1")).toThrow("[ERROR]");
    expect(() => validationTryCount("1.5")).toThrow("[ERROR]");
    expect(() => validationTryCount("jeong")).toThrow("[ERROR]");
  });
});
