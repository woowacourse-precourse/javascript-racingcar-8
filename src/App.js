import { MissionUtils, Console } from "@woowacourse/mission-utils";
import Car from "./Car.js";

export const input = (message) => Console.readLineAsync(message);
export const output = (message) => Console.print(message);

export const validateEmptyValue = (value) => {
  if (value.trim() === "")
    throw new Error("[ERROR] 빈 문자열이 입력되었습니다.");
};

export const validateMaxLength = (value, maxLength = 100) => {
  if (value.length > maxLength)
    throw new Error("[ERROR] 지정된 길이를 초과했습니다.");
};

// 삭제 예정
export const validateEmptyArray = (array) => {
  if (array.length < 1) throw new Error("[ERROR] 배열이 비어있습니다.");
};

export const validatePositiveInteger = (number) => {
  if (number < 1) throw new Error("[ERROR] 1 이상의 정수를 입력해주세요.");
};

export const validateNumber = (number) => {
  if (isNaN(number)) throw new Error("[ERROR] 숫자를 입력해주세요.");
};

export const getCarNames = async () => {
  const INPUT_NAMES_MESSAGE =
    "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n";
  const namesInput = await input(INPUT_NAMES_MESSAGE);

  validateEmptyValue(namesInput);

  return namesInput;
};

export const getTryCount = async () => {
  const INPUT_COUNT_MESSAGE = "시도할 횟수는 몇 회인가요?\n";
  const countInput = await input(INPUT_COUNT_MESSAGE);
  validateEmptyValue(countInput);

  const numberCountInput = Number(countInput);
  validateNumber(numberCountInput);
  validatePositiveInteger(numberCountInput);

  return numberCountInput;
};

export const extractUniqueCarNames = (carNames) => {
  const splitCarNames = carNames.split(",");
  const maxLength = 4;

  const trimmedCarNamesArray = splitCarNames.map((name) => {
    const trimmedName = name.trim();
    validateEmptyValue(trimmedName);
    validateMaxLength(trimmedName, maxLength);
    return trimmedName;
  });

  const carNamesSet = new Set(trimmedCarNamesArray);
  const uniqueCarNamesArray = Array.from(carNamesSet);

  return uniqueCarNamesArray;
};

export const getRandomValue = () => {
  return MissionUtils.Random.pickNumberInRange(0, 9);
};

export const createCars = (carNamesArray) => {
  return carNamesArray.map((name) => new Car(name));
};

export const raceCars = (tryCount, cars) => {
  for (let i = 0; i < tryCount; i++) {
    cars.forEach((car) => {
      const randomValue = getRandomValue();
      car.move(randomValue);

      // ! 라운드마다 경기 결과 출력
      output(car.getStatus());
    });
    output("");
  }
};

export const getWinners = (cars) => {
  const maxDistance = Math.max(...cars.map((car) => car.getDistance()));
  const winners = cars.filter((car) => car.getDistance() === maxDistance);

  return winners;
};

export const outputWinners = (winners) => {
  const winnerNames = winners.map((winner) => winner.getName());
  output(`\n최종 우승자 : ${winnerNames.join(", ")}`);
};

class App {
  async run() {
    try {
      const namesInput = await getCarNames();
      const extractCarNames = extractUniqueCarNames(namesInput);

      const numberCountInput = await getTryCount();

      const cars = createCars(extractCarNames);

      output("\n실행 결과");
      raceCars(numberCountInput, cars);

      const winners = getWinners(cars);
      outputWinners(winners);
    } catch (error) {
      Console.print(`${error.message}`);
      throw error;
    }
  }
}

export default App;
