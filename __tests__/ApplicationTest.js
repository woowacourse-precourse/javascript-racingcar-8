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
test("유효한 숫자(정수) 검증 테스트", () => {
  const app = new App();
  const VALID_NUMBERS = [3, 6];
  const INVALID_NUMBERS = [0.1, "string"];

  VALID_NUMBERS.forEach((num) => {
    expect(() => app.validateIsNum(num)).not.toThrow();
  });
  INVALID_NUMBERS.forEach((value) => {
    expect(() => app.validateIsNum(value)).toThrow("ERROR");
  });
});
test("경주 횟수 검증 테스트", () => {
  const app = new App();
  const VALID_RANGE = [1, 5, 10];
  const INVALID_RANGE = [-1, 0, 11];

  VALID_RANGE.forEach((runNums) => {
    expect(() => app.validateNumRange(runNums)).not.toThrow();
  });

  INVALID_RANGE.forEach((runNums) => {
    expect(() => app.validateNumRange(runNums)).toThrow("ERROR");
  });
});

test("경주 횟수 빈문자열 입력 검증 테스트", () => {
  const app = new App();
  const BLANK_INPUTS = ["", " ", "      ", "\n", "\t"];
  BLANK_INPUTS.forEach((input) => {
    expect(() => app.validateNumBlank(input)).toThrow("[ERROR]");
  });
});

test("플레이어 등록 객체 생성 검증 테스트", () => {
  const app = new App();
  const PLAYERS = ["dog", "cat"];
  const RESULT = app.registerPlayer(PLAYERS);
  expect(Array.isArray(RESULT)).toBe(true);
  expect(RESULT.length).toBe(PLAYERS.length);
  expect(RESULT).toEqual([
    { user: "dog", randomNum: "", score: 0 },
    { user: "cat", randomNum: "", score: 0 },
  ]);
});

test("경주 횟수에 따른 함수 실행 테스트", () => {
  const app = new App();
  const RUN_COUNT = 5;
  const PLAYERS_LIST = [
    { user: "dog", randomNum: "", score: 0 },
    { user: "cat", randomNum: "", score: 0 },
  ];
  const runCountSpy = jest.spyOn(app, "playRandom");
  app.playRace(RUN_COUNT, PLAYERS_LIST);
  expect(runCountSpy).toHaveBeenCalledTimes(RUN_COUNT);
});

test("전진 구분자가 숫자로 변환하는지 검증 테스트", () => {
  const app = new App();
  const FORWARD_RECORD = "---";
  const CONVER_NUMBER = 3;
  const PLAYER_FORWARD_LIST = [
    { user: "dog", randomNum: "---", score: 0 },
    { user: "cat", randomNum: "-", score: 0 },
  ];
  const RESULT = app.convertToScore(PLAYER_FORWARD_LIST);
  expect(RESULT[0].score).toBe(3);
  expect(RESULT[1].score).toBe(1);
});

test("전진 횟수가 최댓값인 플레이어 반환 검증 테스트", () => {
  const app = new App();
  const PLAY_RECORD = [
    { user: "dog", randomNum: "---", score: 3 },
    { user: "cat", randomNum: "-", score: 1 },
    { user: "bear", randomNum: "-", score: 3 },
  ];
  const MAX_NUM = 3;
  const RESULT = app.calcRank(PLAY_RECORD);

  RESULT.forEach((player) => {
    expect(player.score).toBe(MAX_NUM);
  });
  expect(RESULT).toHaveLength(2);
});

test(" 구분자를 사용한 최종 우승자 반환 테스트", () => {
  const app = new App();
  const WINNERS = [
    { user: "dog", randomNum: "---", score: 3 },
    { user: "bear", randomNum: "-", score: 3 },
  ];

  const RESULT = app.winnerList(WINNERS);
  expect(RESULT).toEqual("dog, bear");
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
