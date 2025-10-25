import { Console } from '@woowacourse/mission-utils';
import { OUTPUT_MESSAGES, SYMBOLS } from '../constants/index.js';

export const printResultTitle = () => {
  Console.print(OUTPUT_MESSAGES.RESULT_TITLE);
};

export const printRoundResult = (cars) => {
  cars.forEach((car) => {
    const position = SYMBOLS.CAR_POSITION_MARK.repeat(car.getPosition());
    Console.print(`${car.getName()}${SYMBOLS.CAR_NAME_SEPARATOR}${position}`);
  });
  Console.print('');
};

export const printWinners = (winners) => {
  const winnerNames = winners.join(SYMBOLS.WINNER_SEPARATOR);
  Console.print(`${OUTPUT_MESSAGES.WINNER_PREFIX}${winnerNames}`);
};
