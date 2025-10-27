const ERROR_PREFIX = "[ERROR] ";

export const validateTryCount = (tryCount) => {
    const parsedTryCount = Number(tryCount);
    if (isNaN(parsedTryCount) || !Number.isInteger(parsedTryCount) || parsedTryCount <= 0) {
        throw new Error(`${ERROR_PREFIX} 시도 횟수는 1 이상의 정수여야 합니다.`);
    }
}