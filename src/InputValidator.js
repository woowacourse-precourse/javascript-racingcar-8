class InputValidator {
  validateCarNames(carsList) {
    this.validateEachCarName(carsList);
    this.validateCarCount(carsList);
    this.validateUniqueNames(carsList);
  }

  validateCarCount(carsList) {
    if(carsList.length < 2){
      throw new Error("[ERROR] 자동차를 2대 이상 입력해주세요.");
    }
  }

  validateEachCarName(carsList) {
    for(let i = 0; i < carsList.length; i++){
      this.validateSingleCarName(carsList[i]);
    }
  }

  validateSingleCarName(carName) {
    if(carName.length === 0){
      throw new Error("[ERROR] 이름을 1글자 이상 입력해주세요.");
    }
    if(carName.length > 5){
      throw new Error("[ERROR] 이름은 5자 이하만 가능합니다.");
    }
  }

  validateUniqueNames(carsList) {
    const uniqueCars = [...new Set(carsList)];
    if(uniqueCars.length !== carsList.length){
      throw new Error("[ERROR] 중복되지 않은 이름을 사용해주세요.");
    }
  }

  validateAttempts(attemptsNumber) {
    this.validateAttemptCount(attemptsNumber);
    this.validateAttemptType(attemptsNumber);
  }

  validateAttemptCount(attemptsNumber) {
    if(attemptsNumber < 1){
      throw new Error("[ERROR] 시도할 횟수를 1회 이상 입력해주세요.");
    }
  }

  validateAttemptType(attemptsNumber) {
    if(isNaN(attemptsNumber)){
      throw new Error("[ERROR] 시도할 횟수는 숫자만 입력해주세요.");
    }
  }
}

export default InputValidator;
