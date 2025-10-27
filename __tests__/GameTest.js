import { Game } from "../src/racing/Game.js";
import { Random } from "@woowacourse/mission-utils";

jest.mock("@woowacourse/mission-utils", () => ({
  Random: { pickNumberInRange: jest.fn() },
  Console: { print: jest.fn(), readLineAsync: jest.fn() },
}));

describe("Game", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("한 턴: 4 이상만 전진", () => {
    Random.pickNumberInRange
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(9);

    const game = new Game(["jeong", "kwon", "jun"]);
    const snapshot = game.playOneTurn();

    expect(snapshot).toEqual(["jeong : ", "kwon : -", "jun : -"]);
  });

  test("두 턴 누적 이동", () => {
    Random.pickNumberInRange
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(4)
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(9)
      .mockReturnValueOnce(4);

    const game = new Game(["jeong", "kwon", "jun"]);
    const snapshots = game.play(2);

    expect(snapshots).toEqual([
      ["jeong : -", "kwon : -", "jun : "],
      ["jeong : -", "kwon : --", "jun : -"],
    ]);

    expect(game.winner()).toEqual(["kwon"]);
  });
});
