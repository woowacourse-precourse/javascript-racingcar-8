import App from "../src/App.js";
describe("경주 횟수 입력 검증 테스트", () => {
  describe("숫자(정수) 검증 테스트", () => {
    test("유효한 숫자(정수)검증", () => {
      //given
      const app = new App();
      const VALID_NUMBERS = [3, 6];
      //when, then
      VALID_NUMBERS.forEach((num) => {
        const VALIDED_NUM_RESULT = app.validateIsNum(num);
        expect(VALIDED_NUM_RESULT).toBe(num);
      });
    });

    test("유효하지 않은 숫자(소수, 문자)검증", () => {
      //given
      const app = new App();
      const INVALID_NUMBERS = [0.1, "string"];
      //when, then
      INVALID_NUMBERS.forEach((value) => {
        const VALID_NUM_RESULT = () => app.validateIsNum(value);
        expect(VALID_NUM_RESULT).toThrow("ERROR");
      });
    });
  });

  describe("경주 횟수 검증 범위 테스트", () => {
    test("경주 횟수가 유효한 범위(1~10)", () => {
      //given
      const app = new App();
      const VALID_RANGE = [1, 5, 10];
      //when, then
      VALID_RANGE.forEach((runNums) => {
        const VALID_RANGE_RESULT = app.validateNumRange(runNums);
        expect(VALID_RANGE_RESULT).toBe(runNums);
      });
    });

    test("경주 횟수가 유효하지 않은 범위", () => {
      //given
      const app = new App();
      const INVALID_RANGE = [-1, 0, 11];
      //when, then
      INVALID_RANGE.forEach((runNums) => {
        const INVALID_RANGE_RESULT = () => app.validateNumRange(runNums);
        expect(INVALID_RANGE_RESULT).toThrow("ERROR");
      });
    });
  });

  describe("경주 횟수 입력시 빈 문자열 검증", () => {
    test("경주 횟수가 빈 문자열이 아닌 정상 일경우", () => {
      const app = new App();
      const COUNT_INPUT = "5";
      //when
      const COUNT_INPUT_RESULT = app.validateNumBlank(COUNT_INPUT);
      //then
      expect(COUNT_INPUT_RESULT).toBe(COUNT_INPUT);
    });

    test("경주 횟수가 빈 문자열일 경우 에러", () => {
      //given
      const app = new App();
      const BLANK_INPUTS = ["", " ", "      ", "\n", "\t"];
      //when, then
      BLANK_INPUTS.forEach((input) => {
        const BLANK_INPUTS_RESULT = () => app.validateNumBlank(input);
        expect(BLANK_INPUTS_RESULT).toThrow("[ERROR]");
      });
    });
  });
});
