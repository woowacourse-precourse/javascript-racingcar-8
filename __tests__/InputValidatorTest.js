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
});
