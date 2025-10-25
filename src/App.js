import { Console } from "@woowacourse/mission-utils";
import { MissionUtils } from '@woowacourse/mission-utils';

class App {
  async run() {
    const carInput = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.\n');

    if(!carInput){
      throw new Error('[ERROR] 자동차 이름을 입력하지 않았습니다.')
    }

    let carList = carInput.split(',').map(name => name.trim());
    const uniqueNames = new Set(carList);
    
    if(uniqueNames.size !== carList.length){
      throw new Error('[ERROR] 자동차 이름은 중복될 수 없습니다.')
    }

    if(carList.some(name => name.length === 0)){
      throw new Error('[ERROR] 자동차 이름은 비어있을 수 없습니다.')
    }

    const tryAttempt = await Console.readLineAsync('시도할 횟수는 몇 회인가요? \n')

    if(!tryAttempt){
      throw new Error('[ERROR] 시도할 횟수를 입력하지 않았습니다.')
    }

   
    let carPositions = new Array(carList.length).fill(0);

    Console.print('실행 결과');

    for(let i = 1; i<=tryAttempt; i++){
      for(let j = 0; j<carList.length; j++){
        let randomNumber = MissionUtils.Random.pickNumberInRange(0, 9);
       
        if(randomNumber >= 4) carPositions[j]++;
        
        let moveDisplay = '-'.repeat(carPositions[j])
        Console.print(`${carList[j]} : ${moveDisplay}`)
      }
      Console.print('');
    }

    // 최종 우승자 안내 문구 출력 로직
    const carScore = carList.map((name, index) => ({
      name: name,
      position: carPositions[index]
    }));

    const maxPosition = Math.max(...carPositions);
    const winners = carScore.filter(car => car.position === maxPosition);
    const winnerNames = winners.map(winner => winner.name);
    
    Console.print(`최종 우승자 : ${winnerNames.join(', ')}`);
  }
}

export default App;

// 자동차가 최소 몇 대인지 제시를 하지 않음 -> 따라서 N을 2대 이상이라고 가정
// 전진의 기준이 랜덤숫자와의 차인지 아니면 그냥 한칸인지 제시하지 않음 -> 따라서 그냥 한칸이라고 가정


// 마주친 에러
// 1. 차 이름은 서로 중복되지 않게 한다
