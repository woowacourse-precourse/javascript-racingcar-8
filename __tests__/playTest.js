import App from "../src/App.js";
describe("경주 실행 검증 테스트", () => {
  test("플레이어 등록 객체 생성 테스트", () => {
    //given
    const app = new App();
    const PLAYERS = ["dog", "cat"];
    //when
    const RESULT = app.registerPlayer(PLAYERS);
    //then
    expect(Array.isArray(RESULT)).toBe(true);
    expect(RESULT.length).toBe(PLAYERS.length);
    expect(RESULT).toEqual([
      { user: "dog", randomNum: "", score: 0 },
      { user: "cat", randomNum: "", score: 0 },
    ]);
  });

  test("경주 횟수에 따른 함수 실행 테스트", () => {
    //given
    const app = new App();
    const RUN_COUNT = 5;
    const PLAYERS_LIST = [
      { user: "dog", randomNum: "", score: 0 },
      { user: "cat", randomNum: "", score: 0 },
    ];
    //when
    const RUN_COUNT_SPY = jest.spyOn(app, "playRandom");

    app.playRace(RUN_COUNT, PLAYERS_LIST);
    //then
    expect(RUN_COUNT_SPY).toHaveBeenCalledTimes(RUN_COUNT);
  });

  test("전진 구분자가 숫자로 변환되는지 검증 테스트", () => {
    //given
    const app = new App();
    const FORWARD_RECORD = "---";
    const CONVER_NUMBER = 3;
    const PLAYER_FORWARD_LIST = [
      { user: "dog", randomNum: "---", score: 0 },
      { user: "cat", randomNum: "-", score: 0 },
    ];
    //when
    const RESULT = app.convertToScore(PLAYER_FORWARD_LIST);
    //then
    expect(RESULT[0].score).toBe(3);
    expect(RESULT[1].score).toBe(1);
  });

  test("전진 횟수가 최댓값인 플레이어 반환 검증 테스트", () => {
    //given
    const app = new App();
    const PLAY_RECORD = [
      { user: "dog", randomNum: "---", score: 3 },
      { user: "cat", randomNum: "-", score: 1 },
      { user: "bear", randomNum: "-", score: 3 },
    ];
    const MAX_NUM = 3;
    //when
    const RESULT = app.calcRank(PLAY_RECORD);
    //then
    RESULT.forEach((player) => {
      expect(player.score).toBe(MAX_NUM);
    });
    expect(RESULT).toHaveLength(2);
  });

  test(" 구분자를 사용한 최종 우승자 반환 테스트", () => {
    //given
    const app = new App();
    const WINNERS = [
      { user: "dog", randomNum: "---", score: 3 },
      { user: "bear", randomNum: "-", score: 3 },
    ];
    //when
    const RESULT = app.winnerList(WINNERS);
    //then
    expect(RESULT).toEqual("dog, bear");
  });
});
