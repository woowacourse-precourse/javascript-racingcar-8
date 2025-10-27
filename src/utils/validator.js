import { ERROR_MESSAGES } from "../constants/messages.js";

const ERROR_MESSAGES = {
  EMPTY_NAME: "[ERROR] 이름은 공백일 수 없습니다.",
  NAME_TOO_LONG: "[ERROR] 이름은 5자 이하만 가능합니다.",
  INVALID_NAME_FORMAT: "[ERROR] 이름은 알파벳 대소문자만 가능합니다.",
  INVALID_TRY_COUNT: "[ERROR] 시도 횟수는 1 이상의 정수만 가능합니다.",
};

export function validateCarName(name) {
  if (name.length === 0) {
    throw new Error(ERROR_MESSAGES.EMPTY_NAME);
  }
  if (name.length > 5) {
    throw new Error(ERROR_MESSAGES.NAME_TOO_LONG);
  }
  if (!/^[A-Za-z]+$/.test(name)) {
    throw new Error(ERROR_MESSAGES.INVALID_NAME_FORMAT);
  }
}

export function validateTryCount(input) {
  const count = Number(input);
  if (Number.isNaN(count)) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }
  if (!Number.isInteger(count) || count < 1) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }
  if (/\s/.test(input)) {
    throw new Error(ERROR_MESSAGES.INVALID_TRY_COUNT);
  }
}
