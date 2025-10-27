import { Console } from '@woowacourse/mission-utils';

class OutputView {
  static printCar(car) {
    Console.print(`${car.getName()} : ${car.getPositionBar()}`);
  }

  static printCars(cars) {
    cars.forEach((car) => {
      OutputView.printCar(car);
    });
  }

  static printWinners(winners) {
    Console.print(`최종 우승자 : ${winners.map((winner) => winner.getName()).join(', ')}`);
  }
}

export default OutputView;
