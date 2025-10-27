import { Console } from '@woowacourse/mission-utils';

class OutputView {
  static printStartMessage() {
    Console.print('\n실행 결과');
  }

  static printRoundResult(roundResult) {
    roundResult.forEach(car => {
      const position = '-'.repeat(car.position);
      Console.print(`${car.name} : ${position}`);
    });
    Console.print('');
  }

  static printWinners(winners) {
    const winnerNames = winners.map(winner => winner.name).join(', ');
    Console.print(`최종 우승자 : ${winnerNames}`);
  }
}

export default OutputView;