import { ERROR_MESSAGES, GAME_RULES } from "../constants/index.js";

const validateNotEmpty = (input) => {
  if (input.some((name) => name === "")) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_BLANK);
  }
};

const validateLength = (input) => {
  if (input.some((name) => name.length > GAME_RULES.MAX_CAR_NAME_LENGTH)) {
    throw new Error(ERROR_MESSAGES.CAR_NAME_LENGTH);
  }
};

const validateCarNameArray = (input) => {
  validateNotEmpty(input);
  validateLength(input);
};

export { validateCarNameArray };
