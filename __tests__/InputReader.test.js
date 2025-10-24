import { Console } from "@woowacourse/mission-utils";
import InputReader from "../src/view/InputReader.js";
import { carsNameInputValidator, trialCountInputValidator } from "../src/controller/validator/validator.js";

jest.mock("@woowacourse/mission-utils", () => ({
  Console: { readLineAsync: jest.fn() },
}));

jest.mock("../src/controller/validator/validator.js", () => ({
  carsNameInputValidator: jest.fn(),
  trialCountInputValidator: jest.fn(),
}));

describe("InputReader", () => {
  let inputReader;

  beforeEach(() => {
    inputReader = new InputReader();
    jest.clearAllMocks();
  });

  describe("readCarsName", () => {
    test("✅ 유효한 자동차 이름 입력 시 입력값을 반환해야 한다", async () => {
      // given
      Console.readLineAsync.mockResolvedValue("pobi,woni");
      carsNameInputValidator.mockReturnValue(true);

      // when
      const result = await inputReader.readCarsName();

      // then
      expect(Console.readLineAsync).toHaveBeenCalledWith(
        "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
      );
      expect(carsNameInputValidator).toHaveBeenCalledWith("pobi,woni");
      expect(result).toBe("pobi,woni");
    });

    test("❌ 잘못된 자동차 이름 입력 시 에러를 던져야 한다 - 1", async () => {
      Console.readLineAsync.mockResolvedValue("pobi,,woni");
      carsNameInputValidator.mockReturnValue(false);

      await expect(inputReader.readCarsName()).rejects.toThrow(
        "[ERROR] 자동차 이름은 단어 한 개 또는 콤마로 연결된 단어들이어야 합니다.\n"
      );
    });
  });

  describe("readTrialCount", () => {
    test("✅ 유효한 시도 횟수 입력 시 입력값을 반환해야 한다", async () => {
      Console.readLineAsync.mockResolvedValue("5");
      trialCountInputValidator.mockReturnValue(true);

      const result = await inputReader.readTrialCount();

      expect(Console.readLineAsync).toHaveBeenCalledWith("시도할 횟수는 몇 회인가요?\n");
      expect(trialCountInputValidator).toHaveBeenCalledWith("5");
      expect(result).toBe("5");
    });

    test("❌ 잘못된 시도 횟수 입력 시 에러를 던져야 한다", async () => {
      Console.readLineAsync.mockResolvedValue("0");
      trialCountInputValidator.mockReturnValue(false);

      await expect(inputReader.readTrialCount()).rejects.toThrow("[ERROR] 게임 횟수는 0보다 큰 정수여야 합니다.\n");
    });
  });
});
