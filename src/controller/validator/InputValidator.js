class InputValidator {
  carsNameInputValidator = (input) => {
    const regex = /^[a-z]+(?:,[a-z]+)*$/i;
    return regex.test(input);
  };

  trialCountInputValidator = (input) => {
    const number = Number(input);
    if (isNaN(number)) return false;
    if (number <= 0) return false;
    return true;
  };
}

export default InputValidator;
