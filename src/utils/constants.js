export const MAX_NAME_LENGTH = 5;
export const FORWARD_THRESHOLD = 4;
export const RANDOM_MIN = 0;
export const RANDOM_MAX = 9;

export const ERROR_MESSAGES = {
    EMPTY_NAME: '[ERROR] 자동차 이름은 빈 값일 수 없습니다.',
    INVALID_NAME_LENGTH: '[ERROR] 자동차 이름은 5자 이하여야 합니다.',
    DUPLICATE_NAME: '[ERROR] 자동차 이름은 중복될 수 없습니다.',
    NOT_A_NUMBER: '[ERROR] 시도 횟수는 숫자여야 합니다.',
    INVALID_ROUND: '[ERROR] 시도 횟수는 1 이상의 정수여야 합니다.',
};

export const INPUT_MESSAGES = {
    CAR_NAMES: '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n',
    ROUND: '시도할 횟수는 몇 회인가요?\n',
};

export const OUTPUT_MESSAGES = {
    RESULT_HEADER: '\n실행 결과',
    WINNER_PREFIX: '최종 우승자 : ',
};

export const PROGRESS_SYMBOL = '-';