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