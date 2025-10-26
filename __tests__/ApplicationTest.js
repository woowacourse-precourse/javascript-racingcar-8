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

describe("입력 처리", () => {
  test("자동차 이름 입력이 없으면 에러 발생", async () => {
    // given
    const inputs = [""];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 입력값이 없습니다.");
  });

  test("자동차 이름이 5자를 초과하면 에러 발생", async () => {
    // given
    const inputs = ["pobi,javaji"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 이름이 너무 깁니다.");
  });

  test("자동차가 1대 이하면 에러 발생", async () => {
    // given
    const inputs = ["pobi", "5"];
    mockQuestions(inputs);

    // when
    const app = new App();

    // then
    await expect(app.run()).rejects.toThrow("[ERROR] 경주할 자동차가 1대 이상이어야 합니다.");
  });

  test("빈 이름(공백만 있는 경우)은 무시됨", async () => {
    // given
    const app = new App();

    // when
    const cars = app.createCars("pobi, ,woni");

    // then
    expect(cars.length).toBe(2);
    expect(cars[0].name).toBe("pobi");
    expect(cars[1].name).toBe("woni");
  });

  test("쉼표 뒤에 빈 문자열이 있어도 무시됨", async () => {
    // given
    const app = new App();

    // when
    const cars = app.createCars("pobi,woni,");

    // then
    expect(cars.length).toBe(2);
    expect(cars[0].name).toBe("pobi");
    expect(cars[1].name).toBe("woni");
  });

  test("중복된 이름은 자동으로 제거됨", async () => {
    // given
    const app = new App();

    // when
    const cars = app.createCars("pobi,woni,pobi");

    // then
    expect(cars.length).toBe(2);
    expect(cars[0].name).toBe("pobi");
    expect(cars[1].name).toBe("woni");
  });

  test("이름 앞뒤 공백은 자동으로 제거됨", async () => {
    // given
    const app = new App();

    // when
    const cars = app.createCars(" pobi , woni ");

    // then
    expect(cars.length).toBe(2);
    expect(cars[0].name).toBe("pobi");
    expect(cars[1].name).toBe("woni");
  });

  test("createCars는 올바른 Car 배열을 반환함", async () => {
    // given
    const app = new App();

    // when
    const cars = app.createCars("pobi,woni,jun");

    // then
    expect(cars.length).toBe(3);
    expect(cars[0].name).toBe("pobi");
    expect(cars[0].number).toBe(0);
    expect(cars[0].score).toBe(0);
    expect(cars[1].name).toBe("woni");
    expect(cars[1].number).toBe(1);
    expect(cars[2].name).toBe("jun");
    expect(cars[2].number).toBe(2);
  });

  test("5자 이하의 이름은 정상 처리됨", async () => {
    // given
    const app = new App();

    // when
    const cars = app.createCars("a,ab,abc,abcd,abcde");

    // then
    expect(cars.length).toBe(5);
    expect(cars[0].name).toBe("a");
    expect(cars[1].name).toBe("ab");
    expect(cars[2].name).toBe("abc");
    expect(cars[3].name).toBe("abcd");
    expect(cars[4].name).toBe("abcde");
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
