import { ERROR_MESSAGES } from "../constants/error.js";

/**
 * @param {string[]} names
 * @returns {string[]}
 */
export function validationCarNames(names) {
  if (!Array.isArray(names)) {
    throw new Error(ERROR_MESSAGES.INVALID_CAR_NAMES_TYPE);
  }

  if (names.length === 0 || names.every((n) => n.trim() === "")) {
    throw new Error(ERROR_MESSAGES.EMPTY_CAR_NAME_INPUT);
  }

  if (new Set(names).size != names.length) {
    throw new Error(ERROR_MESSAGES.DUPLICATE_NAME);
  }

  if (names.some((n) => n.length > 5)) {
    throw new Error(ERROR_MESSAGES.TOO_LONG_NAME);
  }

  const NAME_RE = /^[A-Za-z가-힣0-9]+$/;
  if (names.some((n) => !NAME_RE.test(n))) {
    throw new Error(ERROR_MESSAGES.INVALID_NAME_CHAR);
  }

  return names.map((n) => n.trim());
}

/**
 * @param {number} tryCount
 */
export function validationTryCount(tryCount) {
  const count = Number(tryCount);

  if (!Number.isInteger(count) || count <= 0) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }

  return count;
}
