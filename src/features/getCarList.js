export const getCarList = (carNames) => {
  const carListArray = carNames.split(","); // ex) [carName, carName2 ...]
  const carListObject = {};

  carListArray.forEach((carName) => {
    if (carName.length < 1 || carName.length > 5)
      throw new Error("[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.");
    carListObject[carName] = 0;
  });

  return carListObject; // ex) {'carName' = 0, 'carName2' = 0 ...}
};
