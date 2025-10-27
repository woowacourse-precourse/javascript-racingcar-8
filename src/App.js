import { Console, Random } from "@woowacourse/mission-utils";
class App {
  async run() {
    const INPUT_NAMES = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const NAMES = this.parseInput(INPUT_NAMES);
    this.validateNames(NAMES);
    const CAR_OBJECTS = NAMES.map((name) => ({ name, steps: 0 }));
    const INPUT_ATTEMPTS = await Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );

    const ATTEMPTS = this.validateAttempts(INPUT_ATTEMPTS);

    Console.print("\n실행 결과\n");
    const WINNERS = this.racing(CAR_OBJECTS, ATTEMPTS);
    Console.print(`최종 우승자 : ${WINNERS.join(", ")}`);
  }
  /**
   *
   * @param {String} input
   * @returns {Array} names
   */
  parseInput(input) {
    return input.split(",").map((name) => name.trim());
  }
  /**
   * @param {Array} cars
   * @param {Number} attempts
   * @returns {Array} WINNERS_NAMES
   */
  racing(cars, attempts) {
    for (let i = 0; i < attempts; i++) {
      this.generateRandomNumbers(cars);
      this.printRacingProgress(cars);
    }
    const WINNERS_NAMES = this.chooseWinners(cars);
    return WINNERS_NAMES;
  }
  /**
   *
   * @param {Array} cars
   * @returns {Array} cars
   */
  generateRandomNumbers(cars) {
    cars.forEach((car) => {
      const randomNumber = Random.pickNumberInRange(0, 9);
      if (randomNumber >= 4) {
        car.steps += 1;
      }
    });
    return cars;
  }
  /**
   *
   * @param {Array} cars
   * @returns {Array} winners
   */
  chooseWinners(cars) {
    const maxSteps = Math.max(...cars.map((car) => car.steps));
    return cars.filter((car) => car.steps === maxSteps).map((car) => car.name);
  }
  // helpers
  // validation functions
  /**
   *
   * @param {Array} names
   * @returns {void}
   */
  validateNames(names) {
    const UNIQUE_NAMES = new Set();
    names.forEach((name) => UNIQUE_NAMES.add(name));
    names.forEach((name) => {
      if (name.length === 0) {
        throw new Error("[ERROR] 자동차 이름은 빈 칸일 수 없습니다.");
      }
    });
    if (names.length !== UNIQUE_NAMES.size) {
      throw new Error("[ERROR] 자동차 이름은 중복될 수 없습니다.");
    }
  }
  /**
   *
   * @param {String} attempts
   * @returns {Number} ATTEMPTS
   */
  validateAttempts(attempts) {
    attempts = String(attempts ?? "").trim();
    if (!/^\d+$/.test(attempts)) {
      throw new Error("[ERROR] 시도 횟수는 숫자여야 합니다.");
    }
    const ATTEMPTS = Number(attempts);
    if (ATTEMPTS <= 0) {
      throw new Error("[ERROR] 시도 횟수는 1 이상이어야 합니다.");
    }
    return ATTEMPTS;
  }
  //print functions
  /**
   *
   * @param {Array} cars
   * @return {void}
   */
  printRacingProgress(cars) {
    const progress = cars
      .map((car) => `${car.name} : ${"-".repeat(car.steps)}`)
      .join("\n");
    Console.print(progress + "\n\n");
  }
}
export default App;
