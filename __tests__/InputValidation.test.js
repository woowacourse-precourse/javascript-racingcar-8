import { Console } from "@woowacourse/mission-utils";
import InputReader from "../src/view/InputReader.js";
import InputValidator from "../src/controller/validator/InputValidator.js";

jest.mock("@woowacourse/mission-utils", () => ({
  Console: { readLineAsync: jest.fn() },
}));

describe("InputReader + InputValidation (통합 테스트)", () => {
  let inputReader;
  let inputValidator;

  beforeEach(() => {
    inputReader = new InputReader();
    inputValidator = new InputValidator();
    jest.clearAllMocks();
  });

  // 🧩 자동차 이름 입력 검증
  describe("readCarsName", () => {
    test("✅ 유효한 자동차 이름 입력 시 그대로 반환해야 한다", async () => {
      Console.readLineAsync.mockResolvedValue("pobi,woni");
      const result = await inputReader.readCarsName();

      expect(result).toBe("pobi,woni");
      expect(inputValidator.carsNameInputValidator("pobi,woni")).toBe(true);
    });

    test("❌ 이름이 영문자로 구성되지 않은 경우 에러 발생", async () => {
      Console.readLineAsync.mockResolvedValue("kk##,min");
      await expect(inputReader.readCarsName()).rejects.toThrow(
        "[ERROR] 자동차 이름은 단어 한 개 또는 콤마로 연결된 단어들이어야 합니다.\n"
      );
    });

    test("❌ 쉼표가 중복된 경우 에러 발생", async () => {
      Console.readLineAsync.mockResolvedValue("pobi,,woni");
      await expect(inputReader.readCarsName()).rejects.toThrow(
        "[ERROR] 자동차 이름은 단어 한 개 또는 콤마로 연결된 단어들이어야 합니다.\n"
      );
    });
  });

  // 🧩 시도 횟수 입력 검증
  describe("readTrialCount", () => {
    test("✅ 양의 정수 입력 시 정상 반환", async () => {
      Console.readLineAsync.mockResolvedValue("3");
      const result = await inputReader.readTrialCount();

      expect(result).toBe("3");
      expect(inputValidator.trialCountInputValidator("3")).toBe(true);
    });

    test("❌ 0 또는 음수 입력 시 에러 발생", async () => {
      Console.readLineAsync.mockResolvedValue("0");
      await expect(inputReader.readTrialCount()).rejects.toThrow("[ERROR] 게임 횟수는 0보다 큰 정수여야 합니다.\n");

      Console.readLineAsync.mockResolvedValue("-5");
      await expect(inputReader.readTrialCount()).rejects.toThrow("[ERROR] 게임 횟수는 0보다 큰 정수여야 합니다.\n");
    });

    test("❌ 숫자가 아닌 입력 시 에러 발생", async () => {
      Console.readLineAsync.mockResolvedValue("abc");
      await expect(inputReader.readTrialCount()).rejects.toThrow("[ERROR] 게임 횟수는 0보다 큰 정수여야 합니다.\n");
    });
  });
});
