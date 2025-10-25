import { Console } from '@woowacourse/mission-utils';
import { INPUT_MESSAGES } from '../constants/index.js';
import * as Parser from '../utils/parser.js';
import * as Validator from '../utils/validator.js';

export const readCarNames = async () => {
  const input = await Console.readLineAsync(INPUT_MESSAGES.CAR_NAMES);
  const carNames = Parser.parseCarNames(input);

  Validator.validateCarCount(carNames);
  carNames.forEach((name) => {
    Validator.validateCarName(name);
    Validator.validateCarNameLength(name);
  });
  Validator.validateDuplicateCarNames(carNames);

  return carNames;
};

export const readAttemptCount = async () => {
  const input = await Console.readLineAsync(INPUT_MESSAGES.ATTEMPT_COUNT);
  Validator.validateAttemptCount(input);
  return Number(input);
};
