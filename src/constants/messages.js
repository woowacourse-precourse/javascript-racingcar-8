export const INPUT_MESSAGES = {
  CAR_NAMES: '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)',
  ATTEMPT_COUNT: '시도할 횟수는 몇 회인가요?',
};

export const OUTPUT_MESSAGES = {
  RESULT_TITLE: '\n실행 결과',
  WINNER_PREFIX: '최종 우승자 : ',
};

export const ERROR_MESSAGES = {
  EMPTY_CAR_NAME: '[ERROR] 자동차 이름은 빈 문자열일 수 없습니다.',
  CAR_NAME_TOO_LONG: '[ERROR] 자동차 이름은 5자 이하여야 합니다.',
  DUPLICATE_CAR_NAME: '[ERROR] 자동차 이름은 중복될 수 없습니다.',
  NO_CARS: '[ERROR] 최소 1대 이상의 자동차가 필요합니다.',
  INVALID_ATTEMPT_COUNT: '[ERROR] 시도 횟수는 숫자여야 합니다.',
  ATTEMPT_COUNT_NOT_POSITIVE: '[ERROR] 시도 횟수는 1 이상이어야 합니다.',
};
