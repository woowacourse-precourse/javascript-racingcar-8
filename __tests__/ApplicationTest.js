import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";
import { parseAttemptCount, parseCarNames } from "../src/InputValidator.js";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

describe("자동차 경주", () => {
  test("기능 테스트", async () => {
    // given
    const MOVING_FORWARD = 4;
    const STOP = 3;
    const inputs = ["pobi,woni", "1"];
    const logs = ["pobi : -", "woni : ", "최종 우승자 : pobi"];
    const logSpy = getLogSpy();

    mockQuestions(inputs);
    mockRandoms([MOVING_FORWARD, STOP]);

    // when
    const app = new App();
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test("예외 테스트", async () => {
    // given
    const inputs = ["pobi,javaji"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR]");
  });

  describe("입력 검증 테스트", () => {
  // parseCarNames 테스트 (자동차 이름 검증)
  describe("parseCarNames", () => {

    test("쉼표만 있거나 완전히 빈 문자열 입력 시 에러 발생", () => {
      expect(() => parseCarNames(",,")).toThrow(
        "[ERROR] 경주할 자동차는 최소 한 대 이상 유효해야 합니다."
      );
      expect(() => parseCarNames("")).toThrow(
        "[ERROR] 경주할 자동차는 최소 한 대 이상 유효해야 합니다."
      );
    });

    test("자동차 이름이 5자 초과 또는 1자 미만일 때 에러 발생", () => {
      expect(() => parseCarNames("pobi,supercar")).toThrow(
        "[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다."
      );
      expect(() => parseCarNames("pobi,,woni")).toThrow(
        "[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다."
      );
    });

    test("자동차 이름이 중복될 때 에러 발생", () => {
      expect(() => parseCarNames("pobi,woni,pobi")).toThrow(
        "[ERROR] 자동차 이름은 중복될 수 없습니다."
      );
    });
    
    test("정상적인 입력은 에러가 발생하지 않고 배열을 반환", () => {
      expect(() => parseCarNames("pobi,woni")).not.toThrow();
      expect(parseCarNames("pobi , woni")).toEqual(['pobi', 'woni']);
    });
  });

  // parseAttemptCount 테스트 (시도 횟수 검증)
  describe("parseAttemptCount", () => {
    
    test("0 이하의 정수 또는 숫자가 아닌 입력 시 에러 발생", () => {
      expect(() => parseAttemptCount("0")).toThrow(
        "[ERROR] 시도할 횟수는 양의 정수여야 합니다."
      );
      expect(() => parseAttemptCount("-5")).toThrow(
        "[ERROR] 시도할 횟수는 양의 정수여야 합니다."
      );
      expect(() => parseAttemptCount("abc")).toThrow(
        "[ERROR] 시도할 횟수는 양의 정수여야 합니다."
      );
    });
    
    test("실수(소수점 포함) 입력 시 에러 발생", () => {
      expect(() => parseAttemptCount("3.5")).toThrow(
        "[ERROR] 실수는 입력 불가능합니다."
      );
      expect(() => parseAttemptCount("1.0")).toThrow(
        "[ERROR] 실수는 입력 불가능합니다."
      );
    });

    test("숫자가 아닌 문자가 포함된 입력 시 에러 발생", () => {
      expect(() => parseAttemptCount("3a")).toThrow(
        "[ERROR] 시도할 횟수는 숫자로만 구성된 양의 정수여야 합니다."
      );
      expect(() => parseAttemptCount(" 5")).toThrow(
        "[ERROR] 시도할 횟수는 숫자로만 구성된 양의 정수여야 합니다."
      );
    });
    
    test("정상적인 양의 정수 입력은 에러가 발생하지 않음", () => {
      expect(() => parseAttemptCount("1")).not.toThrow();
      expect(parseAttemptCount("10")).toBe(10);
    });
  });
});
});