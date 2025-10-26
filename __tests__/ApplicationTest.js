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

describe("경주 진행", () => {
  test("랜덤값이 4 이상이면 자동차가 전진함", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([45]); // 두 자리 숫자: 4와 5

    // when
    await app.moveCars(cars);

    // then
    expect(cars[0].score).toBe(1);
    expect(cars[1].score).toBe(1);
  });

  test("랜덤값이 4 미만이면 자동차가 전진하지 않음", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([32]); // 두 자리 숫자: 3과 2

    // when
    await app.moveCars(cars);

    // then
    expect(cars[0].score).toBe(0);
    expect(cars[1].score).toBe(0);
  });

  test("랜덤값 4는 전진함 (경계값)", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([43]); // 두 자리: 4와 3

    // when
    await app.moveCars(cars);

    // then
    expect(cars[0].score).toBe(1);
  });

  test("랜덤값 3은 전진하지 않음 (경계값)", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([34]); // 두 자리: 3과 4

    // when
    await app.moveCars(cars);

    // then
    expect(cars[0].score).toBe(0);
  });

  test("moveCars 실행 시 각 자동차의 진행 상황이 출력됨", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([45]); // 두 자리: 4와 5
    const logSpy = getLogSpy();

    // when
    await app.moveCars(cars);

    // then
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("pobi : -"));
    expect(logSpy).toHaveBeenCalledWith(expect.stringContaining("woni : -"));
  });

  test("racing 메서드는 지정된 횟수만큼 경주를 진행함", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([45, 67, 89]); // 3번의 경주

    // when
    await app.racing(cars, 3);

    // then
    expect(cars[0].score).toBe(3);
    expect(cars[1].score).toBe(3);
  });

  test("여러 라운드 동안 각 자동차의 점수가 누적됨", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([43, 25, 61]); // 3번의 경주

    // when
    await app.racing(cars, 3);

    // then
    expect(cars[0].score).toBe(2); // 4(전진), 2(정지), 6(전진)
    expect(cars[1].score).toBe(1); // 3(정지), 5(전진), 1(정지)
  });

  test("3대의 자동차가 독립적으로 전진함", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni,jun");
    mockRandoms([435]); // 세 자리: 4, 3, 5

    // when
    await app.moveCars(cars);

    // then
    expect(cars[0].score).toBe(1); // 4 전진
    expect(cars[1].score).toBe(0); // 3 정지
    expect(cars[2].score).toBe(1); // 5 전진
  });

  test("자동차가 한 번에 최대 1칸만 전진함", async () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    mockRandoms([93]); // 두 자리: 9와 3

    // when
    await app.moveCars(cars);

    // then
    expect(cars[0].score).toBe(1);
  });
});

describe("우승자 판정", () => {
  test("가장 높은 점수를 가진 자동차가 우승자로 선정됨", () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni,jun");
    cars[0].score = 5;
    cars[1].score = 3;
    cars[2].score = 4;

    // when
    const winner = app.findWinner(cars);

    // then
    expect(winner).toBe("pobi");
  });

  test("동점인 경우 모든 우승자가 쉼표로 구분되어 반환됨", () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni,jun");
    cars[0].score = 5;
    cars[1].score = 5;
    cars[2].score = 3;

    // when
    const winners = app.findWinner(cars);

    // then
    expect(winners).toBe("pobi, woni");
  });

  test("모든 자동차가 동점인 경우 모두 우승자로 반환됨", () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni,jun");
    cars[0].score = 3;
    cars[1].score = 3;
    cars[2].score = 3;

    // when
    const winners = app.findWinner(cars);

    // then
    expect(winners).toBe("pobi, woni, jun");
  });

  test("점수가 0인 자동차만 있어도 우승자가 선정됨", () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    cars[0].score = 0;
    cars[1].score = 0;

    // when
    const winners = app.findWinner(cars);

    // then
    expect(winners).toBe("pobi, woni");
  });

  test("2대 중 1대만 우승한 경우", () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni");
    cars[0].score = 3;
    cars[1].score = 5;

    // when
    const winner = app.findWinner(cars);

    // then
    expect(winner).toBe("woni");
  });

  test("우승자 이름이 올바른 순서로 반환됨", () => {
    // given
    const app = new App();
    const cars = app.createCars("pobi,woni,jun,chloe");
    cars[0].score = 3;
    cars[1].score = 5;
    cars[2].score = 5;
    cars[3].score = 2;

    // when
    const winners = app.findWinner(cars);

    // then
    expect(winners).toBe("woni, jun");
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
