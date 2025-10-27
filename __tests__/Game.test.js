import Game from "../src/Game.js";

describe("Game 클래스 우승자 판별(getWinners) 테스트", () => {
  let game;

  test("가장 많이 전진한 단독 우승자를 반환한다.", () => {
    // given
    game = new Game(["pobi", "woni", "jun"]);
    game.cars[0].position = 5;
    game.cars[1].position = 3;
    game.cars[2].position = 4;

    // when
    const winners = game.getWinners();

    // then
    expect(winners).toEqual(["pobi"]);
  });

  test("가장 많이 전진한 공동 우승자들을 반환한다.", () => {
    // given
    game = new Game(["pobi", "woni", "jun"]);
    game.cars[0].position = 5;
    game.cars[1].position = 3;
    game.cars[2].position = 5;

    // when
    const winners = game.getWinners();

    // then
    expect(winners).toEqual(["pobi", "jun"]);
  });

  test("모든 차가 0점일 경우 모두를 우승자로 반환한다.", () => {
    // given
    game = new Game(["pobi", "woni", "jun"]);

    // when
    const winners = game.getWinners();

    // then
    expect(winners).toEqual(["pobi", "woni", "jun"]);
  });
});