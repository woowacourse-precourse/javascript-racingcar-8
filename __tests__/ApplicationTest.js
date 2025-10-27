// @ts-nocheck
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
  let app;

  beforeEach(() => {
    app = new App();
  })

  test("최소 횟수 시도", async () => {
    // given
    const MOVING_FORWARD = 4;
    const STOP = 3;
    const inputs = ["pobi,woni", "1"];
    const logs = ["pobi : -", "woni : ", "최종 우승자 : pobi"];
    const logSpy = getLogSpy();

    mockQuestions(inputs);
    mockRandoms([MOVING_FORWARD, STOP]);

    // when
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test("최대 횟수 시도", async () => {
    // given
    const MOVING_FORWARD = 4;
    const STOP = 3;
    const inputs = ["pobi,woni", "20"];
    const logs = ["pobi : -------------", "woni : -------------", "최종 우승자 : pobi, woni"];
    const logSpy = getLogSpy();

    const pobiMoves = [
      ...Array(15).fill(MOVING_FORWARD),
      ...Array(5).fill(STOP)
    ];
    const woniMoves = [
      ...Array(15).fill(MOVING_FORWARD),
      ...Array(5).fill(STOP)
    ];
    const randoms = [];

    for (let i = 0; i < 20; i++) {
      randoms.push(pobiMoves[i]);
      randoms.push(woniMoves[i]);
    }
    
    mockQuestions(inputs);
    mockRandoms(randoms);

    // when
    await app.run();

    // then
    logs.forEach((log) => {
      expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
    });
  });

  test("예외 테스트 1: 이름이 5글자보다 많을 때", async () => {
    // given
    const inputs = ["pobi,javaji"];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 5글자 이하의 이름을 입력해주세요.");
  });

  test("예외 테스트 2: 입력된 이름이 없는 경우", async () => {
    // given
    const inputs = [""];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 한 글자 이상의 이름을 입력해주세요.");
  });

  test("예외 테스트 3: 허용하지 않는 문자가 들어오는 경우", async () => {
    // given
    const inputs = ["a b:c,1"];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 허용하지 않는 문자가 존재합니다. (허용하지 않는 문자: " ", ":", "1")'
    );
  });

  test("예외 테스트 4: 너무 많은 이름이 입력되는 경우", async () => {
    // given
    const inputs = ["a,b,c,d,e,f,g,h,i,j,k,l,m"];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow(
      "[ERROR] 1개 이상, 10개 이하의 이름을 입력해주세요. (현재 개수: 13)"
    );
  });

  test("예외 테스트 5: 중복된 이름이 존재하는 경우", async () => {
    // given
    const inputs = ["hello,hello,world,world,abc"];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow(
      '[ERROR] 중복되지 않는 이름을 입력해주세요. (중복된 이름: "hello", "world")'
    );
  });

  test("예외 테스트 6: 숫자 입력에 숫자가 아닌 문자가 들어오는 경우", async () => {
    // given
    const inputs = ["hello,world", "number"];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow(
      "[ERROR] 문자가 아닌, 1 이상, 20 이하 범위의 올바른 자연수를 입력해주세요."
    );
  });

  test("예외 테스트 7: 범위에 벗어나는 숫자가 입력되는 경우 (1~20)", async () => {
    // given
    const inputs = ["hello,world", "25"];
    mockQuestions(inputs);

    // then
    await expect(app.run()).rejects.toThrow(
      "[ERROR] 1 이상, 20 이하 범위에 존재하는 올바른 자연수를 입력해주세요."
    );
  });
});
