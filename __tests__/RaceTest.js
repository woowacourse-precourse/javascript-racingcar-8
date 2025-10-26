import Race from "../src/models/Race.js";

const makeRandomFn = (sequence) => {
  const queue = [...sequence];
  return () => queue.shift();
};

describe("Race 클래스 테스트", () => {
  test("이름 목록으로 Car 인스턴스들을 가진 Race를 생성한다", () => {
    const race = Race.ready(["pobi", "woni", "jun"]);

    expect(race.getRoundResultLines()).toEqual([
      "pobi : ",
      "woni : ",
      "jun : ",
    ]);
  });

  test("랜덤값이 4 이상인 자동차만 전진한다 (한 라운드)", () => {
    const race = Race.ready(["pobi", "woni", "jun"]);

    const randomFn = makeRandomFn([4, 3, 9]);

    race.playRound(randomFn);

    expect(race.getRoundResultLines()).toEqual([
      "pobi : -",
      "woni : ",
      "jun : -",
    ]);
  });

  test("여러 라운드를 진행한다", () => {
    const race = Race.ready(["pobi", "woni"]);

    race.playRound(makeRandomFn([0, 7])); // 1라운드: pobi 정지 / woni 전진
    race.playRound(makeRandomFn([9, 1])); // 2라운드 : pobi 전진 / woni 정지

    expect(race.getRoundResultLines()).toEqual(["pobi : -", "woni : -"]);
  });

  test("각 자동차의 상태 문자열 배열을 반환한다", () => {
    const race = Race.ready(["pobi", "woni"]);

    race.playRound(makeRandomFn([5, 0]));

    const lines = race.getRoundResultLines();
    expect(lines).toEqual(["pobi : -", "woni : "]);
  });

  test("최대 이동 거리를 가진 자동차 이름을 반환한다 (동점 허용)", () => {
    const race = Race.ready(["pobi", "woni", "jun"]);

    race.playRound(makeRandomFn([4, 0, 4])); // pobi = 1 / woni = 0 / jun = 1

    const winnerNames = race.winners().map((w) => w.getName());
    expect(winnerNames).toEqual(["pobi", "jun"]);
  });

  test("모두 0칸이면 전원이 우승 처리된다", () => {
    const race = Race.ready(["pobi", "woni"]);
    race.playRound(makeRandomFn([0, 0]));

    const winnerNames = race.winners().map((w) => w.getName());
    expect(winnerNames).toEqual(["pobi", "woni"]);
  });
});
