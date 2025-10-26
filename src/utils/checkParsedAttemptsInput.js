function checkParsedAttemptsInput(parsedAttemptsInput) {
  if (Number.isNaN(parsedAttemptsInput)) {
    throw new Error('[ERROR] 시도할 횟수는 숫자 형태의 입력만 가능합니다!');
  }

  if (parsedAttemptsInput <= 0) {
    throw new Error('[ERROR] 시도할 횟수는 1 이상의 입력만 가능합니다!');
  }

  if (parsedAttemptsInput !== Math.trunc(parsedAttemptsInput)) {
    throw new Error('[ERROR] 시도할 횟수는 자연수 입력만 가능합니다!');
  }
}

export default checkParsedAttemptsInput;
