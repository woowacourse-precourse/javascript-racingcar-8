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

  test("예외 테스트 1: 자동차 이름이 5자를 초과할 시", async () => {
    // given
    const inputs = ["pobi,javaji"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 이름은 5자 이하만 가능합니다.");
  });

  test("예외 테스트 2-1: 자동차 이름이 비어있을 때 (마지막 이름 뒤에 쉼표가 있을 때)", async () => {
    // given
    const inputs = ["jun,"];
    mockQuestions(inputs);
  
    // when
    const app = new App();
  
    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 이름을 1글자 이상 입력해주세요.");
  });
  test("예외 테스트 2-2: 자동차 이름을 입력하지 않았을 때", async () => {
    // given
    const inputs = [""];
    mockQuestions(inputs);
  
    // when
    const app = new App();
  
    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 이름을 1글자 이상 입력해주세요.");
  });
  test("예외 테스트 3: 자동차 이름이 중복되었을 때", async () => {
    // given
    const inputs = ["pobi,pobi"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 중복되지 않은 이름을 사용해주세요.");
  });
  test("예외 테스트 4: 자동차를 1대만 입력했을 때", async () => {
    // given
    const inputs = ["pobi"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 자동차를 2대 이상 입력해주세요.");
  });

  test("예외 테스트 5-1: 시도할 횟수를 숫자가 아닌 다른 타입일 때", async () => {
    // given
    const inputs = ["pobi,java", "abc"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 시도할 횟수는 숫자만 입력해주세요.");
  });
  test("예외 테스트 5-2: 시도할 횟수를 입력하지 않았을 때", async () => {
    // given
    const inputs = ["pobi,java", ""];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 시도할 횟수는 숫자만 입력해주세요.");
  });
  test("예외 테스트 6: 시도할 횟수를 0으로 입력했을 때", async () => {
    // given
    const inputs = ["pobi,java", "0"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 시도할 횟수를 1회 이상 입력해주세요.");
  });
});
