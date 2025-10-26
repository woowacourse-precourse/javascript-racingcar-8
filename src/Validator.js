class Validator {
  static validateCarNames(names) {
    if (names === null || names === undefined) {
      throw new Error('[ERROR] 잘못된 입력입니다.');
    }

    const specialCharRegex = /[^a-zA-Z0-9,]/;
    if (specialCharRegex.test(names)) {
      throw new Error('[ERROR] 잘못된 입력입니다.');
    }

    const nameArray = names.split(',');
    nameArray.forEach((name) => {
      if (name.length > 5) {
        throw new Error('[ERROR] 자동차 이름 길이 조정이 필요합니다.');
      }
    });
  }

  static validateAttempts(attempts) {
    if (
      attempts === null ||
      attempts === undefined ||
      attempts.trim() === '' ||
      isNaN(Number(attempts))
    ) {
      throw new Error('[ERROR] 숫자로 입력해야 합니다.');
    }

    if (Number(attempts) < 0) {
      throw new Error('[ERROR] 음수는 허용되지 않습니다.');
    }

    if (/[^0-9]/.test(attempts)) {
      throw new Error('[ERROR] 숫자로 입력해야 합니다.');
    }
  }
}

export default Validator;
