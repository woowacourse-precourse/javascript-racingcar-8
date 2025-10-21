export const getCarList = (str) => {
  const carList = str.split(",");
  carList.forEach((carName) => {
    if (carName.length < 1 || carName.length > 5)
      throw new Error("[ERROR] 자동차 이름은 1자 이상, 5자 이하여야 합니다.");
  });
  return carList;
};
