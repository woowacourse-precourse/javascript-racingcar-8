import { Console } from '@woowacourse/mission-utils';

class OutputView {
  printStartMessage() {
    Console.print('\n실행 결과');
  }

  printCurrentTurnResult(carList) {
    carList.forEach((car) => {
      Console.print(`${car.getCarName()} : ${'-'.repeat(car.getSteps())}`);
    });
    Console.print('');
  }
  printWinner(winnerNames) {
    Console.print(`최종 우승자 : ${winnerNames.join(', ')}`);
  }
}

export default OutputView;
