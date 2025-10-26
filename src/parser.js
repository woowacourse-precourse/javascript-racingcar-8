export const racingCarInputParser = (racingCarInput) => {
  const racingCars = racingCarInput.split(",").map((carName) => carName.trim());

  // 경주용 자동차 이름 예외처리
  racingCars.forEach((racingCarName) => {
    if (racingCarName.length > 5)
      throw new Error("자동차 이름의 길이는 5자 이하여야 합니다.");
    if (racingCarName.length === 0)
      throw new Error("자동차 이름을 작성해주세요");
  });

  return racingCars;
};

export const isValidRacingCount = (racingCount) => {
  if (Number(racingCount) < 0 || isNaN(racingCount))
    throw new Error("정확한 숫자를 입력해주세요");

  return racingCount;
};
