import { Game } from "../src/App";

describe("checkTurnsInputValid 메서드 테스트", () => {
  const game = new Game()
  test("올바른 입력", () => {
    expect(() => game.checkTurnsInputValid("1")).not.toThrow()
    expect(() => game.checkTurnsInputValid("15")).not.toThrow()
    expect(() => game.checkTurnsInputValid("100")).not.toThrow()
  })

  test("잘못된 입력(문자, 음수, 0)", () => {
    expect(() => game.checkTurnsInputValid("")).toThrow("[ERROR]")
    expect(() => game.checkTurnsInputValid("0")).toThrow("[ERROR]")
    expect(() => game.checkTurnsInputValid("#")).toThrow("[ERROR]")
  })
})

describe("initTurns 메서드 테스트", () => {
  let game
  beforeEach(() => {
    game = new Game();
  });

  test("올바른 횟수 입력시 초기화", async () => {
    jest.spyOn(game, "getInput").mockResolvedValue("12")
    await game.initTurns()
    expect(game.turns).toEqual(12)
  })

  test("잘못된 횟수 입력시 에러", async () => {
    jest.spyOn(game, "getInput").mockResolvedValue("0")
    await expect(game.initTurns()).rejects.toThrow("[ERROR]")
  })
})