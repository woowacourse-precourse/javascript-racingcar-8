import { ERROR_MESSAGES } from '../constant/errorMessages.js';

import { GAME_CONSTANTS } from '../constant/gameConstants.js';

export function ValidateCarNames(cars) {
  cars.forEach((car) => {
    if (
      car.length > GAME_CONSTANTS.MAX_CAR_NAME_LENGTH ||
      car.length < GAME_CONSTANTS.MIN_CAR_NAME_LENGTH
    )
      throw new Error(ERROR_MESSAGES.INVALID_CAR_NAME);
  });
  const carNames = new Set(cars);
  if (carNames.size !== cars.length)
    throw new Error(ERROR_MESSAGES.DUPLICATED_CAR_NAME);
}

export function ValidateCount(gameCount) {
  if (isNaN(gameCount) || gameCount.trim() === '')
    throw new Error(ERROR_MESSAGES.INVALID_GAMECOUNT);
  if (Number(gameCount) < GAME_CONSTANTS.MIN_GAME_COUNT)
    throw new Error(ERROR_MESSAGES.COUNT_MUST_BE_POSITIVE);
}
