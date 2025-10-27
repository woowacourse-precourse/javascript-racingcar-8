import {MissionUtils} from '@woowacourse/mission-utils';
import {OUTPUT_MESSAGES, PROGRESS_SYMBOL} from '../utils/constants.js';

class OutputView {
    printResultHeader() {
        MissionUtils.Console.print(OUTPUT_MESSAGES.RESULT_HEADER);
    }

    printRoundResult(cars) {
        cars.forEach((car) => {
            const progress = PROGRESS_SYMBOL.repeat(car.getPosition());
            MissionUtils.Console.print(`${car.getName()} : ${progress}`);
        });
        MissionUtils.Console.print('');
    }

    printWinners(winners) {
        const winnerNames = winners.join(', ');
        MissionUtils.Console.print(`${OUTPUT_MESSAGES.WINNER_PREFIX}${winnerNames}`);
    }
}

export default OutputView;