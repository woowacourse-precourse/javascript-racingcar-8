import { ERROR } from "../message.js";
import { askCarNames } from "./console.js";

// carListObject 객체를 반환합니다. (예: {car1: 0, car2: 0})
export const getCarList = async () => {
  const carNames = await askCarNames();

  const carListArray = carNames.split(",");
  const carListObject = initCarScores(carListArray);

  return carListObject;
};

// carListObject 객체를 생성하여 반환하며, 각 자동차에 대해 초기 점수를 설정합니다.(0점)
const initCarScores = (carListArray) => {
  const carListObject = {};

  carListArray.forEach((carName) => {
    // 유효성 검사
    if (carName.length < 1 || carName.length > 5)
      throw new Error(ERROR.NAME_LENGTH);

    carListObject[carName] = 0;
  });

  return carListObject;
};
