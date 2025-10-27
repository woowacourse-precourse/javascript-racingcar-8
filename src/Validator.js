const Validator = {
  CarNames(cars) {
    if (cars.trim() === "") {
      throw new Error("[ERROR] 자동차 이름은 빈 문자열일 수 없습니다.");
    }
    if (cars.split(",").length < 2) {
      throw new Error("[ERROR] 자동차 이름은 최소 2개 이상이어야 합니다.");
    }
    if (cars.split(",").some((name) => name.length > 5)) {
      throw new Error("[ERROR] 자동차 이름은 5자 이하여야 합니다.");
    }
  },
  RaceRounds(rounds) {
    if (rounds.trim() === "") {
      throw new Error("[ERROR] 시도할 횟수는 빈 문자열일 수 없습니다.");
    }
    if (isNaN(rounds)) {
      throw new Error("[ERROR] 시도할 횟수는 숫자여야 합니다.");
    }
    if (rounds <= 0) {
      throw new Error("[ERROR] 시도할 횟수는 양수여야 합니다.");
    }
  },
};

export default Validator;
