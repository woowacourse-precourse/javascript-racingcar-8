import { Game } from "../src/App";
import { Random } from "@woowacourse/mission-utils";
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