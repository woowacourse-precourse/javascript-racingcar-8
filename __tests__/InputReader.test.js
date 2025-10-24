import { Console } from "@woowacourse/mission-utils";
import InputReader from "../src/view/InputReader.js";

jest.mock("@woowacourse/mission-utils", () => ({
  Console: { readLineAsync: jest.fn() },
}));

describe("InputReader", () => {
  let inputReader;
  let mockCarsNameValidator;
  let mockTrialCountValidator;

  beforeEach(() => {
    inputReader = new InputReader();
    mockCarsNameValidator = jest.fn();
    mockTrialCountValidator = jest.fn();
    jest.clearAllMocks();
  });

  describe("readCarsName", () => {
    test("✅ 사용자가 이름을 입력 시 입력값을 반환해야 한다", async () => {
      // given
      Console.readLineAsync.mockResolvedValue("pobi,woni");

      // when
      const result = await inputReader.readCarsName();

      // then
      expect(Console.readLineAsync).toHaveBeenCalledWith(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );
      expect(result).toBe("pobi,woni");
    });
  });

  describe("readTrialCount", () => {
    test("✅ 사용자가 시도 횟수 입력 시 입력값을 반환해야 한다", async () => {
      Console.readLineAsync.mockResolvedValue("5");

      const result = await inputReader.readTrialCount();

      expect(Console.readLineAsync).toHaveBeenCalledWith("시도할 횟수는 몇 회인가요?\n");
      expect(result).toBe("5");
    });
  });
});
