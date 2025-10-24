import { Console, Random } from '@woowacourse/mission-utils';

class App {
  async run() {
    const carNamesInput = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n'
    );
    const tryCountInput =
      await Console.readLineAsync('시도할 횟수는 몇 회인가요? \n');

    Console.print(
      this.calculateMoveFlags(
        this.generateRandomNumbersForCars(this.splitCars(carNamesInput))
      )
    );
  }

  splitCars(carNamesInput) {
    return carNamesInput.split(',');
  }

  generateRandomNumbersForCars(carNames) {
    return carNames.map((name) => {
      const random = Random.pickNumberInRange(0, 9);
      return { name, random };
    });
  }

  calculateMoveFlags(randomNumbers) {
    return randomNumbers.map(({ name, random }) => {
      const canMove = random >= 4;
      return { name, canMove };
    });
  }
}

export default App;
