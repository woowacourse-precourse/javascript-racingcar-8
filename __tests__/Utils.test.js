import CarsNameParser from "../src/controller/utils/CarsNameParser.js";
import RandomNumberPicker from "../src/controller/utils/RandomNumberPicker.js";
import WinnerCalculator from "../src/controller/utils/WinnerCalculator.js";
import { MissionUtils } from "@woowacourse/mission-utils";

describe("CarsNameParser 테스트", () => {
  let carsNameParser;
  let randomNumberPicker;
  let winnerCalculator;

  beforeEach(() => {
    carsNameParser = new CarsNameParser();
    randomNumberPicker = new RandomNumberPicker();
    winnerCalculator = new WinnerCalculator();
    jest.clearAllMocks();
  });

  test("✅ 자동차 이름 나열 스트링을 콤마로 스플릿하여 반환", async () => {
    expect(carsNameParser.parse("pobi,woni")).toStrictEqual(["pobi", "woni"]);
  });

  test("✅ 0과 9 사이의 임의의 수를 반환", async () => {});
});

describe("RandomNumberPicker 테스트", () => {
  test("pickNumberInRange를 0~9로 호출한다", () => {
    const spy = jest.spyOn(MissionUtils.Random, "pickNumberInRange");
    const picker = new RandomNumberPicker();

    picker.execute();

    expect(spy).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith(0, 9);

    spy.mockRestore();
  });

  test("pickNumberInRange의 반환값은 0~9", () => {
    const picker = new RandomNumberPicker();
    for (let i = 0; i < 100; i++) {
      const n = picker.execute();
      expect(n).toBeGreaterThanOrEqual(0);
      expect(n).toBeLessThanOrEqual(9);
      expect(Number.isInteger(n)).toBe(true);
    }
  });
});

describe("WinnerCalculator 테스트", () => {
  let calculator;

  beforeEach(() => {
    calculator = new WinnerCalculator();
  });

  test("✅ 단일 최대값을 가진 우승자 한 명을 반환한다", () => {
    const record = [
      { name: "pobi", value: 3 },
      { name: "woni", value: 1 },
      { name: "jun", value: 2 },
    ];

    const winners = calculator.calculate(record);

    expect(winners).toStrictEqual([record[0]]);
  });

  test("✅ 공동 최대값이면 입력 순서를 유지한 채 다수를 반환한다", () => {
    const record = [
      { name: "a", value: 5 },
      { name: "b", value: 5 },
      { name: "c", value: 3 },
    ];

    const winners = calculator.calculate(record);

    expect(winners).toStrictEqual([record[0], record[1]]);
  });

  test("✅ 원소가 하나면 그 원소를 우승자로 반환한다", () => {
    const record = [{ name: "solo", value: 7 }];

    const winners = calculator.calculate(record);

    expect(winners).toStrictEqual([record[0]]);
  });
});
