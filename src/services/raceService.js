import {
  INPUT_MESSAGES,
  CAR_NAME_DELIMITER,
  CAR_NAME_MAX_LENGTH,
} from "../constants";
import { input } from "../utils";
import {
  validateEmptyValue,
  validateMaxLength,
  validatePositiveInteger,
  validateNumber,
} from "../utils/validation.js";

export const getCarNames = async () => {
  const namesInput = await input(INPUT_MESSAGES.NAMES);
  validateEmptyValue(namesInput);

  return namesInput;
};

export const getTryCount = async () => {
  const countInput = await input(INPUT_MESSAGES.TRY_COUNT);
  validateEmptyValue(countInput);

  const numberCountInput = Number(countInput);
  validateNumber(numberCountInput);
  validatePositiveInteger(numberCountInput);

  return numberCountInput;
};

export const extractUniqueCarNames = (carNames) => {
  const splitCarNames = carNames.split(CAR_NAME_DELIMITER);

  const trimmedCarNamesArray = splitCarNames.map((name) => {
    const trimmedName = name.trim();
    validateEmptyValue(trimmedName);
    validateMaxLength(trimmedName, CAR_NAME_MAX_LENGTH);
    return trimmedName;
  });

  const carNamesSet = new Set(trimmedCarNamesArray);
  return Array.from(carNamesSet);
};
