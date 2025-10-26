import { runRace } from "../src/race.js";

describe("runRace()", () => {
  const Car1 = {
    move: jest.fn(),
    getName: jest.fn(() => "pobi"),
    getPosition: jest.fn(() => 2),
  };

  const Car2 = {
    move: jest.fn(),
    getName: jest.fn(() => "woni"),
    getPosition: jest.fn(() => 1),
  };

  test("지정된 횟수만큼 각 자동차 move 호출", () => {
    const cars = [Car1, Car2];
    runRace(cars, 3);

    expect(Car1.move).toHaveBeenCalledTimes(3);
    expect(Car2.move).toHaveBeenCalledTimes(3);
  });
});
