const Validator = {
  validateCarNames(cars) {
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
};

export default Validator;
