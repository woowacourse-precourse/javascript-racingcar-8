export function parseCarNames(inputName) {
  const rawCars = inputName.split(",").map((name) => name.trim());

  if (rawCars.every((name) => name.length === 0)) {
    throw new Error("[ERROR] 경주할 자동차는 최소 한 대 이상 유효해야 합니다.");
  }

  if (rawCars.some((name) => name.length === 0 || name.length > 5)) {
    throw new Error("[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.");
  }

  const cars = rawCars.filter((name) => name.length > 0);

  const uniqueCarNames = new Set(cars);
  if (uniqueCarNames.size !== cars.length) {
    throw new Error("[ERROR] 자동차 이름은 중복될 수 없습니다.");
  }

  return cars;
}

export function parseAttemptCount(inputCnt) {
  const cnt = parseInt(inputCnt);

  if (!Number.isInteger(cnt) || cnt < 1) {
    throw new Error("[ERROR] 시도할 횟수는 양의 정수여야 합니다.");
  }

  if (inputCnt.includes(".")) {
    throw new Error("[ERROR] 실수는 입력 불가능합니다.");
  }

  if (String(cnt) !== inputCnt && !inputCnt.includes(".")) {
    throw new Error(
      "[ERROR] 시도할 횟수는 숫자로만 구성된 양의 정수여야 합니다."
    );
  }

  return cnt;
}
