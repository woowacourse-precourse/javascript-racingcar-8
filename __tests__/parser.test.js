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
});
