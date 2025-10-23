import { Console } from "@woowacourse/mission-utils";
import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  async run() {
    const carInput = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분) \n');
    
    if(!carInput){
      throw new Error('[ERROR] 자동차 이름을 입력하지 않았습니다.')
    }

    let carList = carInput.split(',');
    
    let randonNumber = MissionUtils.Random.pickNumberInRange(0, 9);


  }
}

export default App;

// 자동차가 최소 몇 대인지 제시를 하지 않음 -> 따라서 N을 2대 이상이라고 가정