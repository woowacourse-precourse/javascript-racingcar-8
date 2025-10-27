import { MissionUtils } from "@woowacourse/mission-utils";

export const generateRandomNumbers = (count) => {
  const randomNumbers = [];
  for (let i = 0; i < count; i += 1) {
    randomNumbers.push(MissionUtils.Random.pickNumberInRange(0, 9));
  }
  return randomNumbers;
};
