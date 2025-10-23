export const carsNameInputValidator = (input) => {
  const regex = /^[^,]+(?:,[^,]+)*$/;
  return regex.test(input);
};

export const trialCountInputValidator = (input) => {
  const number = Number(input);
  if (isNaN(number)) return false;
  if (number <= 0) return false;
  return true;
};
