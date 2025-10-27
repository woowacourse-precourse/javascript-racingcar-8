import { Random } from '@woowacourse/mission-utils';
import Car from '../src/model/Car.js';
import CarRacingGame from '../src/model/CarRacingGame.js';

const mockExtractRandomNumber = (numbers) => {
  Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, Random.pickNumberInRange);
};

describe('CarRacingGame 클래스 테스트', () => {
  test('자동차 이름 배열아 받아 Car 객체 배열을 생성하고, 시도 횟수를 저장한다.', () => {
    const carList = [new Car('pobi'), new Car('woni')];
    const gameCount = 5;

    const game = new CarRacingGame(carList, gameCount);

    expect(game.getCarList()).toEqual(carList);
    expect(game.getGameCount()).toBe(gameCount);
  });
  test('한 턴이 지나면 자동차들이 조건에 맞게 전진한다.', () => {
    const carList = [new Car('pobi'), new Car('woni')];
    const game = new CarRacingGame(carList, 1);

    const randomNumber = [4, 3];
    mockExtractRandomNumber(randomNumber);

    game.playOneTurn();
    expect(game.getCarList().map((car) => car.getSteps())).toEqual([1, 0]);
  });
  test('모든 턴을 진행한 후 우승자를 반환한다', () => {
    const carList = [new Car('pobi'), new Car('woni')];
    const game = new CarRacingGame(carList, 3);

    const randomNumber = [4, 3, 9, 4, 6, 1];
    mockExtractRandomNumber(randomNumber);

    for (let i = 0; i < game.getGameCount(); i++) {
      game.playOneTurn();
    }

    expect(game.getWinners()).toEqual(['pobi']);
  });
});
