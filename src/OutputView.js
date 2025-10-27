import { Console } from '@woowacourse/mission-utils';

const OutputView = {
  printStartMessage() {
    Console.print('\n실행결과');
  },

  printRoundResult(round) {
    round.forEach(({ name, position }) => {
      Console.print(`${name} : ${'-'.repeat(position)}`);
    });
  },

  printWinners(winners) {
    Console.print(`최종 우승자 : ${winners.join(', ')}`);
  },

  printError(message) {
    Console.print(message);
  },
};

export default OutputView;
