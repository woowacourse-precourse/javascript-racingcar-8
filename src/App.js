import { Console, Random } from "@woowacourse/mission-utils";
import validateCarNames from "./utils/validateCarNames.js";
import validateTryCount from "./utils/validateTryCount.js";

class App {
  async run() {
    let inputCarName = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
    
    const carNames = validateCarNames(inputCarName);

    const carMap = new Map();  // 전진 횟수를 카운트 하기 위한 Map
    carNames.forEach((v) => carMap.set(v, 0))

    let inputTry = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    validateTryCount(inputTry);

    Console.print('\n실행 결과');

    for(let i=0; i<inputTry; i++) {
      advanceCalculate(carMap);
    }

    const winnerArr = findWinners(carMap);
    printWinners(winnerArr);
  }
}

function pickRandomNumber() {
  return Random.pickNumberInRange(0, 9);
}

function isAdvance(n) {
  if (n >= 4) return true;
  else return false;
}

function advanceCalculate(carList) {
  carList.forEach((count, name) => {
    const randomNumber = pickRandomNumber();

    if (isAdvance(randomNumber)) carList.set(name, count + 1);
  });

  printRoundResult(carList);
  Console.print('');
}

function printRoundResult(carList) {
  carList.forEach((count, name) => {
    Console.print(`${name} : ${'-'.repeat(count)}`);
  });
}

function findWinners(carList) {
  const maxCount = Math.max(...carList.values());
  const winners = [];

  carList.forEach((count, name) => {
    if (count === maxCount) {
      winners.push(name);
    }
  })

  return winners;
}

function printWinners(winnerList) {
  Console.print(`최종 우승자 : ${winnerList.join(', ')}`);
}

export default App;
