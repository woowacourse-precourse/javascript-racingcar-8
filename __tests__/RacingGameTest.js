import {Random} from "@woowacourse/mission-utils";
import RacingGame from "../src/RacingGame.js";
import Car from "../src/Car.js";

jest.mock("@woowacourse/mission-utils", () => ({
    Random: {
        pickNumberInRange: jest.fn(),
    },
    Console: {
        print: jest.fn(),
        readLineAsync: jest.fn(),
    },
}));

describe("🚗 자동차 경주 게임 테스트", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe("이름 검증", () => {
        test("빈 문자열이면 [ERROR] 발생", () => {
            expect(() => new Car("")).toThrow("[ERROR]");
        });

        test("5자를 초과하면 [ERROR] 발생", () => {
            expect(() => new Car("abcdef")).toThrow("[ERROR]");
        });

        test("중복된 이름이 있으면 [ERROR] 발생", () => {
            expect(() => new RacingGame("pobi,pobi", 3)).toThrow("[ERROR]");
        });
    });

    describe("시도 횟수 검증", () => {
        test("0 이하이거나 숫자가 아니면 [ERROR] 발생", () => {
            expect(() => new RacingGame("pobi,woni", 0)).toThrow("[ERROR]");
            expect(() => new RacingGame("pobi,woni", "a")).toThrow("[ERROR]");
        });

        test("1 이상의 정수면 정상 통과", () => {
            const game = new RacingGame("pobi,woni", 3);
            expect(game.tryCount).toBe(3);
        });
    });

    describe("전진 조건 검증", () => {
        test("Random 결과가 4 이상이면 이동한다", () => {
            const game = new RacingGame("pobi", 1);
            Random.pickNumberInRange.mockReturnValue(9);
            const [round] = game.startRace().rounds;

            expect(round[0].position).toBe(1);
        });

        test("Random 결과가 3 이하이면 이동하지 않는다", () => {
            const game = new RacingGame("pobi", 1);
            Random.pickNumberInRange.mockReturnValue(2);
            const [round] = game.startRace().rounds;

            expect(round[0].position).toBe(0);
        });
    });

    describe("공동 우승자 계산", () => {
        test("최대 이동거리가 같으면 여러 명 우승", () => {
            const game = new RacingGame("pobi,jun", 2);

            // 모든 호출에서 랜덤값 >=4로 가정 (둘 다 계속 전진)
            Random.pickNumberInRange
                .mockReturnValueOnce(8) // round1 pobi
                .mockReturnValueOnce(9) // round1 jun
                .mockReturnValueOnce(5) // round2 pobi
                .mockReturnValueOnce(6); // round2 jun

            const {winners} = game.startRace();
            expect(winners.sort()).toEqual(["jun", "pobi"]);
        });
    });

    describe("출력 형식 검증", () => {
        test("라운드 결과가 이름과 '-' 형식으로 출력되어야 함", () => {
            const game = new RacingGame("pobi,woni", 1);

            Random.pickNumberInRange
                .mockReturnValueOnce(9) // pobi
                .mockReturnValueOnce(1); // woni

            const {rounds} = game.startRace();
            const [firstRound] = rounds;

            expect(firstRound).toEqual([
                {name: "pobi", position: 1},
                {name: "woni", position: 0},
            ]);
        });
    });
});