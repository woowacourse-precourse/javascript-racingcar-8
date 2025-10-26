export const INPUT_MESSAGES = Object.freeze({
  NAMES: "경주할 자동차 이름을 입력하세요. (이름은 쉼표(,) 기준으로 구분)\n",
  TRY_COUNT: "시도할 횟수는 몇 회인가요?\n",
});

export const OUTPUT_MESSAGES = Object.freeze({
  RESULT: "\n실행 결과",
  WINNER_ANNOUNCEMENT: "\n최종 우승자 : ",
});

export const ERROR_PREFIX = "[ERROR]";
export const ERROR_MESSAGES = Object.freeze({
  EMPTY_VALUE: "입력값이 비어 있어요. 값을 입력해주세요.",
  EXCEED_MAX_LENGTH: "자동차 이름은 최대 4자까지 입력할 수 있어요.",
  NOT_POSITIVE_INTEGER: "1 이상의 정수를 입력해주세요.",
  NOT_NUMBER: "숫자만 입력할 수 있어요.",
});

export const CAR_NAME_DELIMITER = ",";
export const CAR_NAME_MAX_LENGTH = 4;
