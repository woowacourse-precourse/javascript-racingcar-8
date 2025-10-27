import {MAX_NAME_LENGTH, ERROR_MESSAGES} from './constants.js';

class Validator {
    validateCarNames(input) {
        const carNames = input.split(',').map((name) => name.trim());

        if (carNames.some((name) => name === '')) {
            throw new Error(ERROR_MESSAGES.EMPTY_NAME);
        }

        if (carNames.some((name) => name.length > MAX_NAME_LENGTH)) {
            throw new Error(ERROR_MESSAGES.INVALID_NAME_LENGTH);
        }

        const uniqueNames = new Set(carNames);
        if (uniqueNames.size !== carNames.length) {
            throw new Error(ERROR_MESSAGES.DUPLICATE_NAME);
        }

        return carNames;
    }

    validateRound(input) {
        const round = Number(input.trim());

        if (Number.isNaN(round)) {
            throw new Error(ERROR_MESSAGES.NOT_A_NUMBER);
        }

        if (!Number.isInteger(round) || round < 1) {
            throw new Error(ERROR_MESSAGES.INVALID_ROUND);
        }

        return round;
    }
}

export default Validator;