const ERROR_PREFIX = '[ERROR]';

const ERROR_MESSAGES = Object.freeze({
  NAME_TOO_LONG: `${ERROR_PREFIX} 자동차 이름은 5자 이하여야 합니다.`,
  NAME_EMPTY: `${ERROR_PREFIX} 자동차 이름을 입력해야 합니다.`,
  NAME_LIST_FORMAT_INVALID: `${ERROR_PREFIX} 자동차 이름은 쉼표로 구분된 올바른 형식으로 입력해야 합니다.`,
  NAME_DUPLICATED: `${ERROR_PREFIX} 자동차 이름은 중복될 수 없습니다.`,
  ATTEMPT_COUNT_EMPTY: `${ERROR_PREFIX} 시도 횟수를 입력해야 합니다.`,
  ATTEMPT_COUNT_NON_NUMERIC: `${ERROR_PREFIX} 시도 횟수는 숫자만 입력해야 합니다.`,
  ATTEMPT_COUNT_NOT_POSITIVE: `${ERROR_PREFIX} 시도 횟수는 0보다 커야 합니다.`,
  ATTEMPT_COUNT_NOT_INTEGER: `${ERROR_PREFIX} 시도 횟수는 정수로 입력해야 합니다.`,
});

export default ERROR_MESSAGES;
