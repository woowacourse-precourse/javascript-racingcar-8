import { Console } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../constants/messages.js';
import { parseCarNames } from '../utils/parser.js';
import {
  validateCarName,
  validateCarNameLength,
  validateDuplicateCarNames,
  validateAttemptCount,
} from '../utils/validator.js';

export async function readCarNames() {
  const input = await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
  const carNames = parseCarNames(input);

  carNames.forEach((name) => {
    validateCarName(name);
    validateCarNameLength(name);
  });
  validateDuplicateCarNames(carNames);

  return carNames;
}

export async function readAttemptCount() {
  const input = await Console.readLineAsync(INPUT_MESSAGES.ATTEMPT_COUNT);
  validateAttemptCount(input);
  return Number(input);
}
