import { racingCarInputParser } from "../src/parser.js";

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

  test("이름이 없으면 예외처리 하는가", () => {
    const input = "pobi,,jun";
    expect(() => racingCarInputParser(input)).toThrow(
      "자동차 이름을 작성해주세요"
    );
  });
});
