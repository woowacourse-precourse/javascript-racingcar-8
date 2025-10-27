export const validateCarName = (names) => {
  const carNames = names.split(",").map((name) => name.trim());
  carNames.forEach((name) => {
    if (name.length === 0) {
      throw new Error("[ERROR] 자동차 이름은 공백이 될 수 없습니다.");
    }
    if (name.length > 5) {
      throw new Error("[ERROR] 자동차 이름은 5자 이하만 가능합니다.");
    }
  });

  return carNames;
};

export const validateAttemptCount = (count) => {
  const number = Number(count);
  if (isNaN(number) || !Number.isInteger(number) || number <= 0) {
    throw new Error("[ERROR] 시도 횟수는 1이상의 정수여야합니다.");
  }
};
