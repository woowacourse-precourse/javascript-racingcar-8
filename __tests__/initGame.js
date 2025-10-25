import { Game } from "../src/App";
import { Random, Console } from "@woowacourse/mission-utils";
describe("movePlayer 메서드 테스트", () => {
  let game
  beforeEach(() => {
    game = new Game()
  })
  // afterEach(() => {
  //   jest.restoreAllMocks(); // mock 복구
  // });

  test("4이상의 무작위값 입력시", () => {
    jest.spyOn(Random, "pickNumberInRange").mockReturnValue(5)
    game.movePlayer("peter")
    expect(game.score["peter"]).toEqual(1)
  })

  test("4미만의 무작위값 입력시", () => {
    game.score["amy"] = 0 // 단위테스트에서는 초기화가 안될수있으므로, 별도 초기화
    jest.spyOn(Random, "pickNumberInRange").mockReturnValue(0)
    game.movePlayer("amy")
    // console.log(game.score);
    expect(game.score["amy"]).toEqual(0)
  })
})

describe("printTurn 메서드 테스트", () => {
  let game 
  beforeEach(() => {
    game = new Game()
  })

  test("0아닌점수일때", () => {
    game.players = ["peter", "amy"]
    game.score = {peter : 3, amy : 1}
    jest.spyOn(Console, "print").mockImplementation(() => {})
    game.printTurn()
    expect(Console.print).toHaveBeenCalledWith("peter : ---\namy : -\n")
  })

  test("0포함된점수일때", () => {
    game.players = ["peter", "amy"]
    game.score = {peter : 0, amy : 5}
    jest.spyOn(Console, "print").mockImplementation(() => {})
    game.printTurn()
    expect(Console.print).toHaveBeenCalledWith("peter : \namy : -----\n")
  })
})