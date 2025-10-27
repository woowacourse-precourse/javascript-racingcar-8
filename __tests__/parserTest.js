import { parseNumber, splitCarNames } from "../src/utils/parser";

describe("parserTest", () => {
  describe("splitCarNames", () => {
    it("쉼표로 구분된 자동차 이름 문자열을 받아 자동차 이름 배열로 반환한다.", () => {
      const input = "pobi,crong,honux";

      const result = splitCarNames(input);

      expect(result).toEqual(["pobi", "crong", "honux"]);
    });
  });

  describe("parseNumber", () => {
    it("문자열로 된 시도 횟수를 받아 숫자로 반환한다.", () => {
      const input = "5";

      const result = parseNumber(input);

      expect(result).toBe(5);
    });
  });
});
