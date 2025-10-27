import { Console, Random } from "@woowacourse/mission-utils";

class App {
  async run() {
    let inputCarName = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    const carNames = inputCarName.split(',')

    Console.print(carNames);

    let inputTry = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    const randomNumber = RandomNumberPick();
    Console.print(randomNumber);
    
  }
}

function RandomNumberPick() {
  return Random.pickNumberInRange(0, 9);
}

export default App;
