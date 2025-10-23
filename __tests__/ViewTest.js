import App, {
  input,
  output,
  validateEmptyValue,
  validateMaxLength,
  validateEmptyArray,
  validatePositiveInteger,
  getCarNames,
  getTryCount,
  validateNumber,
} from "../src/App.js";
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

/**
 * 유효성 검사
 */
describe("유효성 검사", () => {
  test("공백을 포함하여 빈 문자열을 검사", async () => {
    // given
    const raw = "  ";

    // when & then
    expect(() => validateEmptyValue(raw)).toThrow("[ERROR]");
  });

  test("비어있지 않은 문자열일 경우 에러가 발생하지 않는다.", () => {
    // given
    const raw = "car";

    // when & then
    expect(() => validateEmptyValue(raw)).not.toThrow();
  });

  test("최대 글자수 이내인지 검사", async () => {
    // given
    const raw = "abcdefg";
    const maxLength = 5;

    // when & then
    expect(() => validateMaxLength(raw, maxLength)).toThrow("[ERROR]");
  });

  test("최대 글자수 이내일 경우 에러가 발생하지 않는다.", () => {
    // given
    const raw = "car";
    const maxLength = 5;

    // when & then
    expect(() => validateMaxLength(raw, maxLength)).not.toThrow();
  });

  test("빈 배열인지 검사", async () => {
    // given
    const raw = [];

    // when & then
    expect(() => validateEmptyArray(raw)).toThrow("[ERROR]");
  });

  test("빈 배열이 아닐 경우 에러가 발생하지 않는다.", () => {
    // given
    const raw = ["car", "bus"];

    // when & then
    expect(() => validateEmptyArray(raw)).not.toThrow();
  });

  test("1 이상의 정수인지 검사", async () => {
    // given
    const raw = 0;

    // when & then
    expect(() => validatePositiveInteger(raw)).toThrow("[ERROR]");
  });

  test("1 이상의 정수일 경우 에러가 발생하지 않는다.", () => {
    // given
    const raw = 3;

    // when & then
    expect(() => validatePositiveInteger(raw)).not.toThrow();
  });

  test("숫자인지 검사", async () => {
    // given
    const raw = "abc";

    // when & then
    expect(() => validateNumber(raw)).toThrow("[ERROR]");
  });

  test("숫자라면 에러가 발생하지 않는다.", () => {
    // given
    const raw = 3;

    // when & then
    expect(() => validateNumber(raw)).not.toThrow();
  });
});

/**
 * 자동차 이름 입력 테스트
 */
describe("자동차 이름 입력", () => {
  test("정상 입력이면 그대로 반환한다.", async () => {
    // given
    const inputs = ["pobi,jun"];
    const prompt =
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n";
    mockQuestions(inputs);

    // when
    const result = await getCarNames();

    // then
    expect(result).toBe("pobi,jun");
    expect(MissionUtils.Console.readLineAsync).toHaveBeenCalledWith(prompt);
  });

  test("빈 문자열(공백 포함)이면 [ERROR]를 던진다.", async () => {
    // given
    const inputs = ["   "];
    mockQuestions(inputs);

    // when & then
    await expect(getCarNames()).rejects.toThrow("[ERROR]");
  });
});

/**
 * 시도할 횟수 입력 테스트
 */
describe("시도할 횟수 입력", () => {
  test("정상 입력이면 그대로 반환한다.", async () => {
    // given
    const inputs = ["3"];
    const prompt = "시도할 횟수는 몇 회인가요?\n";
    mockQuestions(inputs);

    // when
    const result = await getTryCount();

    // then
    expect(result).toBe(3);
    expect(MissionUtils.Console.readLineAsync).toHaveBeenCalledWith(prompt);
  });

  test("숫자가 아니라면 [ERROR]를 던진다.", async () => {
    // given
    const inputs = ["a"];
    mockQuestions(inputs);

    // when & then
    await expect(getTryCount()).rejects.toThrow("[ERROR]");
  });

  test("1 미만이면 [ERROR]를 던진다.", async () => {
    // given
    const inputs = ["0"];
    mockQuestions(inputs);

    // when & then
    await expect(getTryCount()).rejects.toThrow("[ERROR]");
  });
});
