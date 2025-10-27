import { ERROR_MESSAGES, GAME_CONFIG } from "./Constants.js";

export const validateCarNames = (carNamesInput) => {
  const carNames = carNamesInput.split(",");

  carNames.forEach((name) => {
    const trimmedName = name.trim();
    if (trimmedName.length === 0) {
      throw new Error(
        `${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.EMPTY_CAR_NAME}`
      );
    }
    if (trimmedName.length > GAME_CONFIG.MAX_CAR_NAME_LENGTH) {
      throw new Error(
        `${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.INVALID_CAR_NAME_LENGTH}`
      );
    }
  });

  return carNames.map((name) => name.trim());
};

export const validateTryCount = (tryCountInput) => {
  const tryCount = Number(tryCountInput);

  if (isNaN(tryCount) || !Number.isInteger(tryCount)) {
    throw new Error(
      `${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.INVALID_TRY_COUNT_NOT_A_NUMBER}`
    );
  }

  if (tryCount < 1) {
    throw new Error(
      `${ERROR_MESSAGES.PREFIX} ${ERROR_MESSAGES.INVALID_TRY_COUNT_MINIMUM}`
    );
  }

  return tryCount;
};