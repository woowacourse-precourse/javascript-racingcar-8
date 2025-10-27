function checkCarName(carNameArray) {
  for (const carName of carNameArray) {
    if (carName.length > 5) {
      throw new Error('[ERROR] 자동차 이름은 5자 이하만 가능합니다!');
    }
  }
}

export default checkCarName;
