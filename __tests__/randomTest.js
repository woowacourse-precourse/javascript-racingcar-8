import { generateRandomNumbers } from "../src/utils/random";

describe("randomTest", () => {
  describe("generateRandomNumbers", () => {
    it("입력받은 개수만큼 랜덤 숫자 배열을 반환한다", () => {
      const count = 5;
      const randomNumbers = generateRandomNumbers(count);

      expect(randomNumbers).toHaveLength(count);
    });
  });
});
