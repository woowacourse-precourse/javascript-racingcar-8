import App, { extractUniqueCarNames, getRandomValue } from "../src/App.js";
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
  test("자동차 이름 문자열을 쉼표를 기준으로 구분하여 배열로 변환한다.", async () => {
    // given
    const carNames = "pobi, jun, po";

    // when
    const result = extractUniqueCarNames(carNames);

    // then
    expect(result).toEqual(["pobi", "jun", "po"]);
  });

  test("자동차 이름의 중복을 허용한다.", async () => {
    // given
    const carNames = "pobi, jun, pobi,   po   ";

    // when
    const result = extractUniqueCarNames(carNames);

    // then
    expect(result).toEqual(["pobi", "jun", "po"]);
  });

  test("자동차 이름에 빈 이름이 있다면 에러가 발생한다.", async () => {
    // given
    const carNames = "pobi, jun, pobi, , po";

    // when & then
    expect(() => extractUniqueCarNames(carNames)).toThrow("[ERROR]");
  });

  test("자동차 이름이 5자 이상이면 에러가 발생한다.", async () => {
    // given
    const carNames = "pobi, jun, pobi, jiwoo";

    // when & then
    expect(() => extractUniqueCarNames(carNames)).toThrow("[ERROR]");
  });
});

/**
 * 랜덤 값 생성 테스트
 */
describe("랜덤 값 생성", () => {
  test("0~9 사이의 랜덤 값을 1개 반환한다.", async () => {
    // given

    // when
    const result = getRandomValue();

    // then
    expect(result).toBeGreaterThanOrEqual(0); // 0 이상
    expect(result).toBeLessThanOrEqual(9); // 9 이하
    expect(Number.isInteger(result)).toBe(true); // 정수인지 확인
  });
});
