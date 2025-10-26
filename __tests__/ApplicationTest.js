import App, { Car } from "../src/App.js";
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

describe("Car 클래스", () => {
  test("Car 생성 시 name, number, score가 올바르게 초기화되는지 확인", () => {
    // given & when
    const car = new Car("pobi", 0);

    // then
    expect(car.name).toBe("pobi");
    expect(car.number).toBe(0);
    expect(car.score).toBe(0);
  });

  test("Car 생성 시 score는 항상 0으로 시작해야 한다", () => {
    // given & when
    const car1 = new Car("pobi", 0);
    const car2 = new Car("woni", 1);
    const car3 = new Car("jun", 2);

    // then
    expect(car1.score).toBe(0);
    expect(car2.score).toBe(0);
    expect(car3.score).toBe(0);
  });

  test("여러 Car 인스턴스가 독립적으로 생성되는지 확인", () => {
    // given & when
    const car1 = new Car("pobi", 0);
    const car2 = new Car("woni", 1);

    car1.score = 5;

    // then
    expect(car1.score).toBe(5);
    expect(car2.score).toBe(0);
    expect(car1.name).toBe("pobi");
    expect(car2.name).toBe("woni");
  });

  test("Car의 number 속성이 올바르게 저장되는지 확인", () => {
    // given & when
    const car1 = new Car("pobi", 0);
    const car2 = new Car("woni", 1);
    const car3 = new Car("jun", 2);

    // then
    expect(car1.number).toBe(0);
    expect(car2.number).toBe(1);
    expect(car3.number).toBe(2);
  });
});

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
});
