const MESSAGES = {
  ERROR: {
    NAMES_REQUIRED: "[ERROR] 자동차 이름을 입력하세요.",
    EMPTY_NAME: "[ERROR] 자동차 이름은 공백일 수 없습니다.",
    MIN_ONE_CAR: "[ERROR] 최소 한 대 이상의 자동차 이름을 입력하세요.",
    NAME_LENGTH: (n) => "[ERROR] 자동차 이름은 최대 5글자까지 가능합니다.",
    DUP_NAME: (n) => "[ERROR] 중복된 자동차 이름이 있습니다.",
    TRY_REQUIRED: "[ERROR] 시도 횟수를 입력하세요.",
    TRY_POS_INT: "[ERROR] 시도 횟수는 1 이상의 정수여야 합니다.",
  },
  TEXT: {
    ASK_NAMES: "경주할 자동차 이름을 입력하세요. (이름은 쉼표(,)로 구분)",
    ASK_TRIES: "시도할 횟수는 몇 회인가요?",
    HEADER: "실행 결과",
    WINNERS_PREFIX: "최종 우승자 : ",
  },
};

export default MESSAGES;
