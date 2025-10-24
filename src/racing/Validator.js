import { ERROR_MESSAGES } from "../constants/error.js";

/**
 * @param {string[]} names
 */
export function validationCarNames(names) {
  if (!Array.isArray(names)) {
    throw new Error(ERROR_MESSAGES.INVALID_CAR_NAMES_TYPE);
  }
}
