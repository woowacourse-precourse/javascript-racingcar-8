import { getWinners } from "../src/winner.js";

test("단독 우승자 반환", () => {
  const cars = [
    { getName: () => "pobi", getPosition: () => 3 },
    { getName: () => "woni", getPosition: () => 1 },
    { getName: () => "jun", getPosition: () => 2 },
  ];
  expect(getWinners(cars)).toEqual(["pobi"]);
});

test("공동 우승자 반환", () => {
  const cars = [
    { getName: () => "pobi", getPosition: () => 3 },
    { getName: () => "woni", getPosition: () => 3 },
    { getName: () => "jun", getPosition: () => 2 },
  ];
  expect(getWinners(cars)).toEqual(["pobi", "woni"]);
});
