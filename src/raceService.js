import { input } from "./utils.js";
import {
  validateEmptyValue,
  validateMaxLength,
  validatePositiveInteger,
  validateNumber,
} from "./validation.js";

export const getCarNames = async () => {
  const INPUT_NAMES_MESSAGE =
    "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n";
  const namesInput = await input(INPUT_NAMES_MESSAGE);
  validateEmptyValue(namesInput);

  return namesInput;
};

export const getTryCount = async () => {
  const INPUT_COUNT_MESSAGE = "시도할 횟수는 몇 회인가요?\n";
  const countInput = await input(INPUT_COUNT_MESSAGE);
  validateEmptyValue(countInput);

  const numberCountInput = Number(countInput);
  validateNumber(numberCountInput);
  validatePositiveInteger(numberCountInput);

  return numberCountInput;
};

export const extractUniqueCarNames = (carNames) => {
  const splitCarNames = carNames.split(",");
  const maxLength = 4;

  const trimmedCarNamesArray = splitCarNames.map((name) => {
    const trimmedName = name.trim();
    validateEmptyValue(trimmedName);
    validateMaxLength(trimmedName, maxLength);
    return trimmedName;
  });

  const carNamesSet = new Set(trimmedCarNamesArray);
  return Array.from(carNamesSet);
};
