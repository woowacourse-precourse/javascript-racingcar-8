export const GAME_CONFIG = Object.freeze({
  MIN_RANDOM_VALUE: 0,
  MAX_RANDOM_VALUE: 9,
  MOVE_THRESHOLD: 4,
  MAX_CAR_NAME_LENGTH: 5,
});

export const ERROR_MESSAGES = Object.freeze({
  EMPTY_CAR_NAME: '[ERROR] 자동차 이름은 비어있을 수 없습니다.',
  INVALID_CAR_NAME_LENGTH: '[ERROR] 자동차 이름은 5자 이하만 가능합니다.',
  INVALID_ATTEMPT_COUNT_FORMAT: '[ERROR] 시도 횟수는 숫자여야 합니다.',
  INVALID_ATTEMPT_COUNT_RANGE: '[ERROR] 시도 횟수는 1 이상이어야 합니다.',
  DUPLICATE_CAR_NAME: '[ERROR] 자동차 이름은 중복될 수 없습니다.',
});

export const INPUT_MESSAGES = Object.freeze({
  CAR_NAMES: '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n',
  ATTEMPT_COUNT: '시도할 횟수는 몇 회인가요?\n',
});

export const OUTPUT_MESSAGES = Object.freeze({
  RESULT_HEADER: '\n실행 결과',
  WINNERS: '최종 우승자 : ',
});
