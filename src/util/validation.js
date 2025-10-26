import { ERROR_MESSAGES } from '../constant/errorMessages.js';

export function ValidateCarNames(cars) {
  cars.map((car) => {
    if (car.length > 5 || car.trim() === '')
      throw new Error(ERROR_MESSAGES.INVALID_CAR_NAME);
  });
  const carNames = new Set(cars);
  if (carNames.size !== cars.length)
    throw new Error(ERROR_MESSAGES.DUPLICATED_CAR_NAME);
}
export function ValidateCount(gameCount) {
  if (isNaN(gameCount) || gameCount.trim() === '')
    throw new Error(ERROR_MESSAGES.INVALID_GAMECOUNT);
  if (Number(gameCount) <= 0)
    throw new Error(ERROR_MESSAGES.COUNT_MUST_BE_POSITIVE);
}
