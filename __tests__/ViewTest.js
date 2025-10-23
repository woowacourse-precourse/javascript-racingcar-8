import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";
import { input, output } from "../src/App.js";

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
 * 입력 테스트
 */
describe("입력 테스트", () => {
  test("사용자한테 입력을 받고, 입력 값을 반환한다.", async () => {
    // given
    const inputs = ["car"];
    const message = "입력 : ";
    mockQuestions(inputs);

    // when
    const result = await input(message);

    // then
    expect(result).toBe("car");
    expect(MissionUtils.Console.readLineAsync).toHaveBeenCalledWith(message);
  });
});

/**
 * 출력 테스트
 */
describe("출력 테스트", () => {
  test("인자로 전달 받은 값을 출력한다.", async () => {
    // given
    const message = "결과 : ";
    const logSpy = getLogSpy();

    // when
    output(message);

    // then
    expect(logSpy).toHaveBeenCalledWith(message);
  });
});
