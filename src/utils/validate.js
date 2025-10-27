import { ERROR_MESSAGES } from "./constants.js";

export function validateCarName(input) {
  const carNames = input.split(",").map((name) => name.trim());

  if (carNames.some((name) => name.length === 0)) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_EMPTY);
  }

  if (carNames.some((name) => name.length > 5)) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_LESS_5);
  }

  const hasDuplicate = new Set(carNames).size !== carNames.length;
  if (hasDuplicate) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_DUPLICATE);
  }

  return carNames;
}

export function validateRounds(input) {
  const rounds = Number(input.trim());

  if (Number.isNaN(rounds)) {
    throw new Error(ERROR_MESSAGES.ROUNT_NOT_NUMBER);
  }

  if (rounds <= 0) {
    throw new Error(ERROR_MESSAGES.ROUND_NEGATIVE);
  }

  if (!Number.isInteger(rounds)) {
    throw new Error(ERROR_MESSAGES.ROUND_NOT_INT);
  }

  return rounds;
}
