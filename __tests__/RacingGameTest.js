import RacingGame from '../src/models/RacingGame.js';
import {MissionUtils} from '@woowacourse/mission-utils';

const mockRandoms = (numbers) => {
    MissionUtils.Random.pickNumberInRange = jest.fn();
    numbers.reduce((acc, number) => {
        return acc.mockReturnValueOnce(number);
    }, MissionUtils.Random.pickNumberInRange);
};

describe('RacingGame 클래스 테스트', () => {
    test('자동차 이름들로 게임을 생성한다', () => {
        const game = new RacingGame(['pobi', 'woni', 'jun']);
        const cars = game.getCars();

        expect(cars).toHaveLength(3);
        expect(cars[0].getName()).toBe('pobi');
        expect(cars[1].getName()).toBe('woni');
        expect(cars[2].getName()).toBe('jun');
    });

    test('1라운드를 진행하면 각 자동차가 무작위 값에 따라 이동한다', () => {
        mockRandoms([4, 3, 5]);
        const game = new RacingGame(['pobi', 'woni', 'jun']);

        game.playRound();
        const cars = game.getCars();

        expect(cars[0].getPosition()).toBe(1);
        expect(cars[1].getPosition()).toBe(0);
        expect(cars[2].getPosition()).toBe(1);
    });

    test('여러 라운드를 진행한다', () => {
        mockRandoms([4, 3, 5, 4, 4, 3]);
        const game = new RacingGame(['pobi', 'woni', 'jun']);

        game.playRound();
        game.playRound();
        const cars = game.getCars();

        expect(cars[0].getPosition()).toBe(2);
        expect(cars[1].getPosition()).toBe(1);
        expect(cars[2].getPosition()).toBe(1);
    });

    test('단독 우승자를 결정한다', () => {
        mockRandoms([4, 3, 3]);
        const game = new RacingGame(['pobi', 'woni', 'jun']);

        game.playRound();
        const winners = game.getWinners();

        expect(winners).toEqual(['pobi']);
    });

    test('공동 우승자를 결정한다', () => {
        mockRandoms([4, 4, 3]);
        const game = new RacingGame(['pobi', 'woni', 'jun']);

        game.playRound();
        const winners = game.getWinners();

        expect(winners).toEqual(['pobi', 'woni']);
    });

    test('모두가 우승자일 수 있다', () => {
        mockRandoms([3, 3, 3]);
        const game = new RacingGame(['pobi', 'woni', 'jun']);

        game.playRound();
        const winners = game.getWinners();

        expect(winners).toEqual(['pobi', 'woni', 'jun']);
    });
});