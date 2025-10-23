import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const carNamesInput = await Console.readLineAsync(
      '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n'
    );
    const tryCountInput =
      await Console.readLineAsync('시도할 횟수는 몇 회인가요? \n');
  }

  splitCars(carNamesInput) {
    return carNamesInput.split(',');
  }
}

export default App;
