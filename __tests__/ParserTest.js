import { parseRacingInput } from "../src/racing/Parser.js";

describe("Parser", () => {
  test("쉼표 분리 + trim", () => {
    const raw = { nameLine: "jeong, kwon ,  jun", countLine: " 5 " };
    const parsed = parseRacingInput(raw);
    expect(parsed.names).toEqual(["jeong", "kwon", "jun"]);
  });

  test("null 및 빈 입력", () => {
    const raw = { nameLine: "", countLine: "" };
    const parsed = parseRacingInput(raw);
    expect(parsed.names).toEqual([""]);
  });
});
