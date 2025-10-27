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

  // 파라미터화 테스트 추가
  describe.each([
    ["", "[ERROR] 자동차 이름이 비어 있습니다."],
    ["pobi,javaji", "[ERROR] 자동차 이름은 5자 이하여야 합니다."],
    ["pobi, ", "[ERROR] 빈 이름은 허용되지 않습니다."],
    ["  ,woni", "[ERROR] 빈 이름은 허용되지 않습니다."],
  ])("이름 검증 - 입력: %s", (nameLine, errorMsg) => {
    test("run()는 [ERROR]로 reject 되어야 한다", async () => {
      mockQuestions([nameLine]);
      const app = new App();
      await expect(app.run()).rejects.toThrow(errorMsg);
    });
  });

  describe.each([
    ["pobi,woni", "0", "[ERROR] 시도 횟수는 1 이상이어야 합니다."],
    ["pobi,woni", "-1", "[ERROR] 시도 횟수는 1 이상이어야 합니다."],
    ["pobi,woni", "abc", "[ERROR] 시도 횟수는 숫자여야 합니다."],
    ["pobi,woni", "  ", "[ERROR] 시도 횟수는 숫자여야 합니다."],
  ])("시도 횟수 검증 - 입력: %s / %s", (nameLine, attemptLine, errorMsg) => {
    test("run()는 [ERROR]로 reject 되어야 한다", async () => {
      mockQuestions([nameLine, attemptLine]);
      const app = new App();
      await expect(app.run()).rejects.toThrow(errorMsg);
    });
  });

  describe.each([
    [
      [4, 3],
      ["pobi : -", "woni : ", "최종 우승자 : pobi"],
    ],
    [
      [3, 4],
      ["pobi : ", "woni : -", "최종 우승자 : woni"],
    ],
    [
      [4, 4],
      ["pobi : -", "woni : -", "최종 우승자 : pobi, woni"],
    ],
  ])("한 라운드 시뮬레이션 - 랜덤: %j", (randoms, expectedLogs) => {
    test("보드/우승자 출력이 형식에 맞아야 합니다.", async () => {
      const logSpy = getLogSpy();
      mockQuestions(["pobi,woni", "1"]);
      mockRandoms(randoms);

      const app = new App();
      await app.run();

      expectedLogs.forEach((log) => {
        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
      });
    });
  });
});
