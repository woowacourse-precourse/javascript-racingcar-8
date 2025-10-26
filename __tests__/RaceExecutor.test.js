jest.mock("../src/controller/utils/RandomNumberPicker.js", () => {
  const mockExecute = jest.fn();
  const MockedConstructor = jest.fn().mockImplementation(() => ({ execute: mockExecute }));
  return {
    __esModule: true,
    default: MockedConstructor,
    mockExecute,
  };
});

import RaceExecutor from "../src/controller/RaceExecutor.js";
import Car from "../src/model/Car.js";
import { ACTION } from "../src/controller/constants/movement.constants.js";
import RandomNumberPicker, { mockExecute } from "../src/controller/utils/RandomNumberPicker.js";

describe("RaceExecutor", () => {
  let executor;
  let participants;

  beforeEach(() => {
    jest.clearAllMocks();
    executor = new RaceExecutor();
    participants = [new Car(0, "pobi"), new Car(1, "woni"), new Car(2, "jun")];
  });

  test("참가자 수만큼 RandomNumberPicker.execute()를 호출한다", () => {
    // 3명 → 3번 호출될 것으로 기대
    mockExecute.mockReturnValueOnce(0).mockReturnValueOnce(1).mockReturnValueOnce(2);

    executor.execute(participants);

    // 생성자 1회, execute 3회
    expect(RandomNumberPicker).toHaveBeenCalledTimes(1);
    expect(mockExecute).toHaveBeenCalledTimes(participants.length);
  });

  test("roundValue가 4 이상인 참가자만 FORWARD로 이동한다", () => {
    mockExecute.mockReturnValueOnce(4).mockReturnValueOnce(3).mockReturnValueOnce(9);

    executor.execute(participants);

    expect(participants[0].getValue()).toBe(ACTION.FORWARD);
    expect(participants[1].getValue()).toBe(ACTION.STAY);
    expect(participants[2].getValue()).toBe(ACTION.FORWARD);
  });

  test("모두 4 미만이면 아무도 전진하지 않는다", () => {
    mockExecute.mockReturnValueOnce(0).mockReturnValueOnce(1).mockReturnValueOnce(3);

    executor.execute(participants);

    participants.forEach((car) => {
      expect(car.getValue()).toBe(ACTION.STAY);
    });
  });

  test("모두 4 이상이면 모두 전진한다", () => {
    mockExecute.mockReturnValueOnce(4).mockReturnValueOnce(8).mockReturnValueOnce(5);

    executor.execute(participants);

    participants.forEach((car) => {
      expect(car.getValue()).toBe(ACTION.FORWARD);
    });
  });
});
