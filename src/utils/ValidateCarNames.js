const ERROR_PREFIX = "[ERROR] ";

export const validateCarNames = (carNames) => {
    const MAX_CAR_NAME_LENGTH = 5;
    const carNameArray = carNames.split(',').map((name) => name.trim());

    carNameArray.forEach((name) => {
        return checkCarNameLength(name);
    });
}

export const checkCarNameLength = (name) => {
    const MAX_CAR_NAME_LENGTH = 5;
    if (name.length === 0 || name.length > MAX_CAR_NAME_LENGTH) {
        throw new Error(`${ERROR_PREFIX} 자동차 이름은 1자 이상 ${MAX_CAR_NAME_LENGTH}자 이하이어야 합니다.`);
    }
}