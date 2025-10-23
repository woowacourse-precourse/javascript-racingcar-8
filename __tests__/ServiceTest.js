import App, { extractUniqueCarNames } from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

/**
 * 자동차 이름 문자열 파싱 테스트
 */
describe("자동차 이름 문자열 파싱", () => {
  test("자동차 이름 문자열을 중복을 허용한 배열로 변환한다.", async () => {
    // given
    const carNames = "pobi, jun, pobi,   po   ";

    // when
    const result = extractUniqueCarNames(carNames);

    // then
    expect(result).toEqual(["pobi", "jun", "po"]);
  });
});
