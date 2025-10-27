export const MESSAGES = {
  INPUT_CAR_NAMES: "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n",
  INPUT_TRY_COUNT: "시도할 횟수는 몇 회인가요?\n",
  RACE_RESULT_HEADER: "\n실행 결과",
  WINNER_ANNOUNCEMENT_PREFIX: "최종 우승자 : ",
};

export const ERROR_MESSAGES = {
  PREFIX: "[ERROR]",
  INVALID_CAR_NAME_LENGTH: "자동차 이름은 5자 이하만 가능합니다.",
  EMPTY_CAR_NAME: "자동차 이름은 공백이거나 비어있을 수 없습니다.",
  INVALID_TRY_COUNT_NOT_A_NUMBER: "시도할 횟수는 숫자여야 합니다.",
  INVALID_TRY_COUNT_MINIMUM: "시도할 횟수는 1 이상이어야 합니다.",
};

export const GAME_CONFIG = {
  MAX_CAR_NAME_LENGTH: 5,
  MOVE_THRESHOLD: 4,
  MIN_RANDOM: 0,
  MAX_RANDOM: 9,
  POSITION_MARKER: "-",
  WINNER_SEPARATOR: ", ",
};