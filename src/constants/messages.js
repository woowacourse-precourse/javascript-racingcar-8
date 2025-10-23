const MESSAGES = Object.freeze({
  CAR_INPUT: '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n',
  TRY_INPUT: '시도할 횟수는 몇 회인가요?\n',
  RESULT: '\n실행 결과',
  WINNER: '최종 우승자 :',
});

const ERROR_MESSAGES = Object.freeze({
  EMPTY_NAME: '[ERROR] 이름에 빈 값이 포함될 수 없습니다.',
  LONG_INPUT: '[ERROR] 입력 길이가 500이 넘을 수 없습니다.',
  NAME_TOO_LONG: '[ERROR] 이름이 5자가 넘을 수 없습니다.',
  DUPLICATE_NAME: '[ERROR] 중복된 이름이 포함되어 있습니다.',
  NO_TRY_COUNT: '[ERROR] 입력값이 없습니다.',
  CONTAINS_SPACE: '[ERROR] 공백이 포함될 수 없습니다.',
  INVALID_NUMBER: '[ERROR] 유효하지 않은 값입니다.',
  NUMBER_TOO_HIGH: '[ERROR] 횟수가 1000을 넘을 수 없습니다.',
});

export { MESSAGES, ERROR_MESSAGES };
