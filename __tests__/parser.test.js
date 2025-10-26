import { racingCarInputParser } from "../src/parser.js";

describe("racingCarInputParser()", () => {
  test("쉼표 기준으로 이름이 잘 분리된다.", () => {
    const input = "pobi,woni,jun";
    const result = racingCarInputParser(input);
    expect(result).toEqual(["pobi", "woni", "jun"]);
  });
});
