const MAX_NAME_LEGTH = 5;

class InputValidator {
  validateEachCarName(carName) {
    const trimmedCarName = carName.trim();

    if (trimmedCarName === '') {
      throw new Error('[ERROR] 자동차 이름은 공백일 수 없습니다.');
    }

    if (trimmedCarName.length > MAX_NAME_LEGTH) {
      throw new Error(
        `[ERROR] 자동차 이름은 ${MAX_NAME_LEGTH}글자 초과할 수 없습니다.`
      );
    }
  }
}

export default InputValidator;
