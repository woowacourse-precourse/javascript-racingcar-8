// 에러메시지를 상수로
const ERROR_MESSAGES = {
    CAR_NAME_LENGTH: '[ERROR] 자동차 이름은 5자 이하만 가능합니다.',
    CAR_NAME_EMPTY: '[ERROR] 자동차 이름은 공백일 수 없습니다.',
    TRY_COUNT_NOT_A_NUMBER: '[ERROR] 시도할 횟수는 숫자여야 합니다.',
    TRY_COUNT_MINIMUM: '[ERROR] 시도할 횟수는 1 이상이어야 합니다.',
};

const Validator = {
    /**
     * 자동차 이름들의 유효성을 검사.
     * @param {string} carNamesInput - 사용자가 입력한 자동차 이름은 문자열
     */
    validateCarNames(carNamesInput){
        const names = carNamesInput.split(',');

        for (const name of names){
            // 1. 이름 길이 검사 (5자 초과)
            if (name.length > 5){
                throw new Error(ERROR_MESSAGES.CAR_NAME_LENGTH);
            }
            // 2. 이름이 비어있는지 검사 (trim으로 공백 제거 후)
            if (name.trim() === ''){
                throw new Error(ERROR_MESSAGES.CAR_NAME_EMPTY);
            }
        }
    },

    /**
     * 시도할 횟수의 유효성을 검사.
     * @param {string} tryCountInput - 사용자가 입력한 시도 횟수는 문자열
     */
    validateTryCount(tryCountInput){
        // 1. 숫자로 변환이 가능한지 검사
        if (isNaN(tryCountInput) || tryCountInput.trim() === ''){
            throw new Error(ERROR_MESSAGES.TRY_COUNT_NOT_A_NUMBER);
        }

        // 2. 문자열을 숫자로 변환
        const count = Number(tryCountInput);

        // 3. 1 미만의 숫자인지 검사 (정수가 아니거나 0 이하)
        if(count < 1 || !Number.isInteger(count)){
            throw new Error(ERROR_MESSAGES.TRY_COUNT_MINIMUM);
        }
    },
};

export default Validator;