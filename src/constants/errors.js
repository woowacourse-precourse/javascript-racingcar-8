import { RULE } from './rules.js';

export const ERROR = Object.freeze({
  PREFIX: '[ERROR] ',
  EMPTY_NAME: '[ERROR] 자동차 이름은 공백일 수 없습니다.',
  LONG_NAME: (max = RULE.MAX_NAME_LENGTH) =>
    `[ERROR] 자동차 이름은 ${max}글자 초과할 수 없습니다.`,
  BAD_ATTEMPTS: '[ERROR] 시도할 횟수는 1 이상의 정수여야 합니다.',
  ATTEMPTS_NOT_POSITIVE_INTEGER: '[ERROR] 시도한 횟수가 양의 정수가 아닙니다.',
});
