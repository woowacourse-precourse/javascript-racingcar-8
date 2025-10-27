import InputValidator from "../src/InputValidator.js";

describe("InputValidator", () => {
  describe("validateOriginalCarNamesInput", () => {
    test.each([
      ["", "[ERROR] 자동차 이름을 입력해주세요."],
      ["   ", "[ERROR] 자동차 이름을 입력해주세요."],
      [null, "[ERROR] 자동차 이름을 입력해주세요."],
    ])("빈 입력('%s') 시 에러 발생", (input, expectedError) => {
      expect(() => {
        InputValidator.validateOriginalCarNamesInput(input);
      }).toThrow(expectedError);
    });

    test("정상 입력 시 통과", () => {
      const result = InputValidator.validateOriginalCarNamesInput("abc,cdef");
      expect(result).toBe("abc,cdef");
    });
  });

  describe("validateCarNameAfterParsed", () => {
    test.each([
      [["abc", ""], "[ERROR] 자동차 이름은 빈 문자열일 수 없습니다."],
      [["", "cdef"], "[ERROR] 자동차 이름은 빈 문자열일 수 없습니다."],
      [["abced", "", "abcedfg"], "[ERROR] 자동차 이름은 빈 문자열일 수 없습니다."],
    ])("파싱된 자동차 이름에 빈 문자열(%s)시 에러 발생", (input, expectedError) => {
      expect(() => {
        InputValidator.validateCarNameAfterParsed(input);
      }).toThrow(expectedError);
    });

    test.each([
      [["5글자넘는차이름"], "[ERROR] 자동차 이름은 5자 이하만 가능합니다."],
      [["5글자넘는차이름", "두번째5글자넘는차이름"], "[ERROR] 자동차 이름은 5자 이하만 가능합니다."],
      [["하나는안넘는차이름", "두번째는5글자넘는차이름"], "[ERROR] 자동차 이름은 5자 이하만 가능합니다."],
    ])("5자 초과 이름(%s) 시 에러 발생", (names, expectedError) => {
      expect(() => {
        InputValidator.validateCarNameAfterParsed(names);
      }).toThrow(expectedError);
    });

    test.each([[["abc", "def", "ghi"]], [["car"]], [["a", "b", "c", "d", "e"]]])("정상 입력(%s) 시 통과", (names) => {
      const result = InputValidator.validateCarNameAfterParsed(names);
      expect(result).toEqual(names);
    });
  });

  describe("validateRounds", () => {
    test("NaN 입력 시 에러 발생", () => {
      expect(() => {
        InputValidator.validateRounds("숫자가 아닌 것");
      }).toThrow("[ERROR] 시도 횟수는 숫자여야 합니다.");
    });

    test.each([
      [0, "[ERROR] 시도 횟수는 양수여야 합니다."],
      [-1, "[ERROR] 시도 횟수는 양수여야 합니다."],
      [-5, "[ERROR] 시도 횟수는 양수여야 합니다."],
      [3.5, "[ERROR] 시도 횟수는 양수여야 합니다."],
      [2.7, "[ERROR] 시도 횟수는 양수여야 합니다."],
    ])("양의 정수가 아닌 값(%s) 시 에러 발생", (rounds, expectedError) => {
      expect(() => {
        InputValidator.validateRounds(rounds);
      }).toThrow(expectedError);
    });

    test.each([[1], [5], [10], [100]])("양의 정수(%s) 입력 시 통과", (rounds) => {
      const result = InputValidator.validateRounds(rounds);
      expect(result).toBe(rounds);
    });
  });
});
