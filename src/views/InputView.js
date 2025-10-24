import {Console} from '@woowacourse/mission-utils';
import {INPUT_MESSAGES} from '../utils/constants.js';

class InputView {
    async readCarNames() {
        return await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
    }
}

export default InputView;