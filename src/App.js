import {Console} from '@woowacourse/mission-utils';
import {Random} from '@woowacourse/mission-utils';

class Car{
  static totalCars = 0;

  constructor(name){
    this.name = name;
    this.position = 0;
    Car.totalCars+=1;
  }

  move(){
    this.position+=1;
  }

  static getTotalCars(){
    return Car.totalCars;
  }
}

class App {
  async run() {
    const CAR_NAMES = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
    
    //이름 파싱하고 길이 확인
    const CAR_STATE = parseCarNames(CAR_NAMES);
    if(!isNameLengthValid(CAR_STATE)) throw new Error("[ERROR]: 이름은 5자 이하만 입력");

    const INPUT_ATTEMPT_NUM = await Console.readLineAsync("시도할 횟수는 몇 회 인가요?\n");
    const ATTEMPT_NUM = Number(INPUT_ATTEMPT_NUM);
    //정수인지 아닌지 판별, 양수인지 아닌지 판별
    if(!isPositiveInteger(ATTEMPT_NUM)) throw new Error("[ERROR]: 양의 정수만 입력가능");

    everyRound(CAR_STATE,ATTEMPT_NUM);
    
    printFinalWinner(CAR_STATE);
  }
}

function isPositiveInteger(value){
  return Number.isInteger(value) && value>0;
}

function isNameLengthValid(input){
  return input.every(car => car.name.length <=5);
}

function parseCarNames(input){
  return input.split(',').map(name=>new Car(name));
}

function canGoStraight(){
  const RANDOM_NUM = Random.pickNumberInRange(0,9);
  if(RANDOM_NUM>=4) return true;
  return false;
}

function updateCarProgress(cars){
  cars.filter(car=>canGoStraight()).forEach(car=>car.move());
}

function printCarProgress(cars){
  cars.forEach(car => Console.print(`${car.name} : ${"-".repeat(car.position)}`));
  Console.print("");
}

function everyRound(cars,round){
  Console.print(`\n실행 결과`);
  for(let i=0;i<round;i++){
    updateCarProgress(cars);
    printCarProgress(cars);
  }
}

function finalWinner(cars){
  const MAX_VALUE = Math.max(...cars.map(car=>car.position));
  return cars.filter(car => car.position == MAX_VALUE).map(car=>car.name);
}

function printFinalWinner(cars){
  const FINAL_WINNER_ARR = finalWinner(cars);
  Console.print(`최종 우승자 : ${FINAL_WINNER_ARR}`);
}

export default App;
