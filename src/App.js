import { Console, Random } from "@woowacourse/mission-utils";

class App {
  async run() {
    let inputCarName = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    const carNames = inputCarName.split(',')

    Console.print(carNames);

    const carMap = new Map();  // 전진 횟수를 카운트 하기 위한 Map
    carNames.map((v) => (
      carMap.set(v, 0)
    ))

    Console.print(carMap);

    let inputTry = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    for(let i=0; i<inputTry; i++) {
      carMap.forEach((conut, name) => {
        const randomNumber = RandomNumberPick();
        Console.print(`${name}에 대한 랜덤 숫자: ${randomNumber}`);

        if (isAdvance(randomNumber)) {  // 전진되면 전진 카운트 +1
          carMap.set(name, conut + 1);
        }
      });
      
      Console.print(`${i+1}회차 시도`);
      Console.print(carMap);
      Console.print('\n');
    }

    printForm(carMap);
  }
}

function RandomNumberPick() {
  return Random.pickNumberInRange(0, 9);
}

function isAdvance(n) {
  if (n >= 4) return true;
  else return false;
}

function printForm(carList) {
  carList.forEach((count, name) => {
    Console.print(`${name} : ${'-'.repeat(count)}`);
  });
}

export default App;
