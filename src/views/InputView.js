import {Console} from '@woowacourse/mission-utils';
import {INPUT_MESSAGES} from '../utils/constants.js';

class InputView {
    async readCarNames() {
        return await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
    }

    async readRound() {
        return await Console.readLineAsync(INPUT_MESSAGES.ROUND);
    }
}

export default InputView;