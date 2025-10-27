export const GAME_RULES=Object.freeze({
    MOVE_FORWARD_CONDITION:4,
    MIN_RANDOM_NUMBER:0,
    MAX_RANDOM_NUMBER:9,
});

export const ERROR_MESSAGES=Object.freeze({
    INVALID_CAR_NAME_LENGTH:'자동차 이름은 5자 이하만 가능합니다.',
    INVALID_ATTEMPT_COUNT:'시도 횟수는 1 이상의 숫자여야 합니다.',
});

export const PROMPT_MESSAGES=Object.freeze({
    GET_CAR_NAMES:'경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n',
    GET_ATTEMPT_COUNT:'시도할 횟수는 몇 회인가요?\n',
    RESULT_HEADER:'\n실행 결과',
});