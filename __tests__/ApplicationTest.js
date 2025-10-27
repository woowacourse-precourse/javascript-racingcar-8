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

  test("기능 테스트 : 공동우승이 나올 경우", async () => {
    //given
    const inputs = ["pobi,woni,jun", "5"];
    const randoms = [4, 4, 4, 4, 3, 4, 4, 4, 4, 4, 3, 4, 4, 4, 4];
    const logs = [
      "pobi : -----",
      "woni : ----",
      "jun : -----",
      "최종 우승자 : pobi, jun",
    ];
    const logSpy = getLogSpy();

    mockQuestions(inputs);
    mockRandoms(randoms);

    //when
    const app = new App();
    await app.run();

    //then
    const calls = logSpy.mock.calls.map((call) => String(call[0]));
    const winnerLine = calls
      .reverse()
      .find((line) => line.includes("최종 우승자"));

    expect(winnerLine).toBe("최종 우승자 : pobi,jun");
  });

  test("기능 테스트 : 입력값에 공백이 있을 경우 정상작동", async () => {
    //given
    const inputs = [" pobi , woni", "1"];
    const randoms = [4, 3];
    const logs = ["pobi : -", "woni : ", "최종 우승자 : pobi"];
    const logSpy = getLogSpy();
    mockQuestions(inputs);
    mockRandoms(randoms);

    //when
    const app = new App();
    await app.run();

    //then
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

  test("예외테스트 : 이름 입력칸이 비어있을 경우", async () => {
    // given
    const inputs = [",pobi,woni"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR]");
  });

  test.each([["0"], ["-1"], ["a"], ["1.5"]])(
    "예외테스트 : 시도횟수가 0이거나 양수가 아닐 경우들",
    async (tryNum) => {
      // given
      const inputs = ["pobi,woni", tryNum];
      mockQuestions(inputs);

      //when
      const app = new App();

      //then
      await expect(app.run()).rejects.toThrow("[ERROR]");
    }
  );
});
