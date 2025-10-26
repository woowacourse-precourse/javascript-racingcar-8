const validateNotEmpty = (input) => {};

const validateIsNumber = (input) => {};

const validateNotNegative = (input) => {};

const validateTryCount = (input) => {
  validateNotEmpty(input);
  validateIsNumber(input);
  validateNotNegative(input);
};

export default validateTryCount;
