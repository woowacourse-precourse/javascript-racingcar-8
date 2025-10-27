import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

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

test("구분자 테스트", () => {
  const app = new App();
  //given
  const DEFAULT_STRING = "dog,cat,tutle";
  const EXPECTED = ["dog", "cat", "tutle"];
  //when
  const RESULT = app.parseInput(DEFAULT_STRING);
  //then
  expect(RESULT).toEqual(EXPECTED);
});

test("입력값 정규식 테스트", () => {
  const app = new App();
  //given
  const NAME_REGEX = /^[0-9a-zA-Z,]+$/;
  const INPUT = "cat1,cat2,dog";
  const ERROR_INPUT = "cat@고양이/dog";
  // when
  expect(app.vaildateNamePattern(INPUT)).toMatch(NAME_REGEX);
  // then
  expect(() => app.vaildateNamePattern(ERROR_INPUT)).toThrow("[ERROR]");
});

test("입력값 중복 테스트", () => {
  const app = new App();
  //given
  const DUPLICATE_NAME = ["cat", "dog", "cat"];
  //then
  expect(() => app.validateNameDuplicate(DUPLICATE_NAME)).toThrow("[ERROR]");
});
test("숫자 검증 테스트", () => {
  const app = new App();
  const VALID_NUMBERS = [3, 6];
  const INVALID_NUMBERS = [0.1, "string"];

  VALID_NUMBERS.forEach((VALID_NUMBERS) => {
    expect(() => app.validateIsNum(VALID_NUMBERS)).not.toThrow();
  });
  INVALID_NUMBERS.forEach((INVALID_NUMBERS) => {
    expect(() => app.validateIsNum(INVALID_NUMBERS)).toThrow("ERROR");
  });
});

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
});
