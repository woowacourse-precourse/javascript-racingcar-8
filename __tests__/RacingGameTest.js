import RacingGame from "../src/RacingGame.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();
  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

describe("RacingGame", () => {
  describe("게임 진행", () => {
    test("콜백이 라운드 수만큼 호출됨", () => {
      mockRandoms([4, 3, 5, 2, 4, 3, 5, 2, 4, 3]);
      const game = new RacingGame(["ko", "kim"], 5);

      let callCount = 0;
      game.playGame(() => {
        callCount++;
      });

      expect(callCount).toBe(5);
    });

    test("콜백에 자동차 배열이 전달됨", () => {
      mockRandoms([4, 3]);
      const game = new RacingGame(["ko", "kim"], 1);

      game.playGame((cars) => {
        expect(cars).toHaveLength(2);
        expect(cars[0].getCarName()).toBe("ko");
        expect(cars[1].getCarName()).toBe("kim");
      });
    });
  });

  describe("우승자 결정", () => {
    test.each([
      [[4, 3], ["ko"]],
      [[3, 4], ["kim"]],
      [
        [4, 4],
        ["ko", "kim"],
      ],
    ])("랜덤값(%s)에 따른 우승자(%s)", (randomValues, expectedWinners) => {
      mockRandoms(randomValues);
      const game = new RacingGame(["ko", "kim"], 1);

      game.playGame(() => {});
      const winners = game.getWinners();

      expect(winners).toEqual(expectedWinners);
    });

    test("여러 라운드 후 우승자 결정", () => {
      mockRandoms([4, 4, 4, 3, 4, 5, 2, 4, 4]);
      const game = new RacingGame(["ko", "kim", "lee"], 3);

      game.playGame(() => {});
      const winners = game.getWinners();

      expect(winners).toEqual(["kim", "lee"]);
    });

    test("모두 전진 못한 경우 공동 우승", () => {
      mockRandoms([3, 3, 3, 3, 3, 3]);
      const game = new RacingGame(["ko", "kim"], 3);

      game.playGame(() => {});
      const winners = game.getWinners();

      expect(winners).toEqual(["ko", "kim"]);
    });
  });
});
