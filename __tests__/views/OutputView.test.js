import { Console } from '@woowacourse/mission-utils';
import OutputView from '../../src/views/OutputView';
import Car from '../../src/models/Car';

describe('OutputView 테스트', () => {
  let logSpy;

  beforeEach(() => {
    logSpy = jest.spyOn(Console, 'print');
    logSpy.mockClear();
  });

  describe('printCar()로 차 하나의 위치 출력', () => {
    test('자동차의 위치가 0일 때', () => {
      // given
      const car = new Car('pobi');

      // when
      OutputView.printCar(car);

      // then
      expect(logSpy).toHaveBeenCalledWith('pobi : ');
    });

    test('자동차의 위치가 2일 때', () => {
      // given
      const car = new Car('pobi');

      // when
      car.move(true);
      car.move(true);
      OutputView.printCar(car);

      // then
      expect(logSpy).toHaveBeenCalledWith('pobi : --');
    });
  });

  describe('printCars()로 여러 자동차의 위치 출력', () => {
    test('여러 자동차의 위치 출력 테스트', () => {
      // given
      const cars = [new Car('pobi'), new Car('woni'), new Car('jun')];

      // when
      cars[0].move(true);
      cars[1].move(false);
      cars[2].move(true);
      OutputView.printCars(cars);

      // then
      expect(logSpy).toHaveBeenCalledTimes(3);
      expect(logSpy).toHaveBeenNthCalledWith(1, 'pobi : -');
      expect(logSpy).toHaveBeenNthCalledWith(2, 'woni : ');
      expect(logSpy).toHaveBeenNthCalledWith(3, 'jun : -');
    });
  });

  describe('printWinners()로 승자 출력 테스트', () => {
    test('승자가 1명일 때', () => {
      // given
      const winners = [new Car('pobi')];

      // when
      winners[0].move(true);
      OutputView.printWinners(winners);

      // then
      expect(logSpy).toHaveBeenCalledWith('최종 우승자 : pobi');
    });

    test('승자가 2명일 때', () => {
      // given
      const winners = [new Car('pobi'), new Car('jun')];

      // when
      winners[0].move(true);
      winners[1].move(true);
      winners[0].move(true);
      winners[1].move(true);
      OutputView.printWinners(winners);

      // then
      expect(logSpy).toHaveBeenCalledWith('최종 우승자 : pobi, jun');
    });
  });
});
