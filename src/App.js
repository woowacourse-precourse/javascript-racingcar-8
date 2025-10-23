import {Console} from '@woowacourse/mission-utils';

class App {
  async run() {
    const CAR_NAMES = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    const ATTEMPT_NUM = await Console.readLineAsync("시도할 횟수는 몇 회 인가요?\n");
    //정수인지 아닌지 판별, 양수인지 아닌지 판별
    if(!isPositiveInteger(ATTEMPT_NUM)) throw("[ERROR]");
  }
}

function isPositiveInteger(value){
  return Number.isInteger(value) && value>0;
}

export default App;
