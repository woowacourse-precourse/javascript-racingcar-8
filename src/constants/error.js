import { MAX_TRY_COUNT } from './limit.js';

export const ERROR_MESSAGES = Object.freeze({
  OVERFLOW_NAME: '[ERROR] 자동차 이름은 5글자를 초과할 수 없습니다.',
  INPUT_EMPTY_CARNAME: '[ERROR] 자동차 이름은 빈 문자열일 수 없습니다.',
  INVALID_NUMBER: '[ERROR] 숫자는 양의 정수만 가능합니다.',
  OVERFLOW_TRY_COUNT: `[ERROR] 시도 횟수는 ${MAX_TRY_COUNT}이하 까지만 가능합니다.`,
});
