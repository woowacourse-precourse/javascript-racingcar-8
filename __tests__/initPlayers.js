import { Game } from "../src/App";

describe("checkPlayerInputValid 메서드 테스트", () => {
  let game;

  beforeEach(() => {
    game = new Game();
  });

  test("올바른 입력 - 쉼표로 구분된 이름들이 1~5자 이내일 때 통과해야 한다", () => {
    expect(() => game.checkPlayerInputValid("pobi,woni,jun")).not.toThrow();
    expect(() => game.checkPlayerInputValid("pobi, woni,jun")).not.toThrow();
    expect(() => game.checkPlayerInputValid("pobi, woni, jun")).not.toThrow();
    expect(() => game.checkPlayerInputValid("pobi")).not.toThrow();
  });

  test("잘못된 입력 - 이름이 5자 초과일 경우 예외 발생", () => {
    expect(() => game.checkPlayerInputValid("pobiabse")).toThrow("[ERROR]");
  });

  test("숫자나 특수문자를 포함해도 유효해야 한다", () => {
    expect(() => game.checkPlayerInputValid("user1,user2")).not.toThrow();
    expect(() => game.checkPlayerInputValid("#kate, #amy")).not.toThrow();
  });

  test("연속된 쉼표가 포함된 경우 예외 발생", () => {
    expect(() => game.checkPlayerInputValid("user1,,user2")).toThrow("[ERROR]");
  });

  test("공백이거나 비어있는 문자열일 경우 예외 발생", () => {
    expect(() => game.checkPlayerInputValid("")).toThrow("[ERROR]");
    expect(() => game.checkPlayerInputValid(" ")).toThrow("[ERROR]");
  });
});

describe("checkPlayerInputValid 메서드 테스트 with test.each()", () => {
  let game;

  beforeEach(() => {
    game = new Game()
  })

  // 정상 테스트
  test.each([
    ["pobi,woni,jun"],
    ["pobi, woni,jun"],
    ["pobi, woni, jun"],
    ["pobi"],
    ["user1, user2"],
    ["#kate, #amy"],
  ])("checkPlayerInputValid(%s) 정상", (str) => {
    expect(() => game.checkPlayerInputValid(str)).not.toThrow()
  })

  // 비정상 테스트
  test.each([
    ["pobiabse"],
    ["user1,,user2"],
    [",,hi"],
    [""],
    [" "],
  ])("checkPlayerInputValid(%s) 에러", (str) => {
    expect(() => game.checkPlayerInputValid(str)).toThrow("[ERROR]")
  })
})

describe("parseInputToPlayers 메서드 테스트", () => {
  let game

  beforeEach(() => {
    game = new Game()
  })

  test(",를 기준으로 분리", () => {
    const input = "pubi,wuni,jun"
    const result = game.parseInputToPlayers(input)
    expect(result).toEqual(["pubi", "wuni", "jun"])
  })

  test(", 양옆 공백으로 분리", () => {
    const input = "pubi, wuni ,jun , hana"
    const result = game.parseInputToPlayers(input)
    expect(result).toEqual(["pubi", "wuni", "jun", "hana"])
  })

  test("한명만 존재", () => {
    const input = "pubi"
    const result = game.parseInputToPlayers(input)
    expect(result).toEqual(["pubi"])
  })
})

describe("parseInputToPlayers 메서드 테스트 with test.each()", () => {
  const game = new Game()

  test.each([
    ["pobi,wuni,jun", ["pobi", "wuni", "jun"]],
    ["pubi, wuni ,jun , hana", ["pubi", "wuni", "jun", "hana"]],
    ["user1,user2", ["user1", "user2"]],
    ["#kate, #amy", ["#kate", "#amy"]],
    ["peter", ["peter"]],
  ])("parseInputToPlayers(%s)", (str, array) => {
    expect(game.parseInputToPlayers(str)).toEqual(array)
  })
})

describe("initPlayer 메서드 테스트", () => {
  let game
  beforeEach(() => {
    game = new Game();
  });

  test("올바른 입력을 받으면 players 배열과 score 객체가 초기화된다", async () => {
    // getInput를 mock 처리
    jest.spyOn(game, "getInput").mockResolvedValue("pobi, woni, jun");

    await game.initPlayers();

    expect(game.players).toEqual(["pobi", "woni", "jun"]);
    expect(game.score).toEqual({ pobi: 0, woni: 0, jun: 0 });
  });

  test("잘못된 입력이면 에러가 발생한다", async () => {
    jest.spyOn(game, "getInput").mockResolvedValue("pobi,,woni"); // 잘못된 입력

    await expect(game.initPlayers()).rejects.toThrow("[ERROR] 올바른 형식의 사용자 입력!");
  });
})