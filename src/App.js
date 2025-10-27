import {Console} from "@woowacourse/mission-utils"
import Car from "./Car.js";

class App {
  async run() {
    try{
      //1.자동차의 이름과 시도 횟수 입력 메소드 호출
    const carNames = await this.getCarNames();
    const tryCount = await this.getTryCount();

    //2.자동차 이름의 구분자 설정 메소드 호출
    const carList = this.parseCarNames(carNames);
    
    //3.전진 조건 로직처리
    const cars = carList.map((carName) => new Car(carName));

    let tryCountNum = this.parseTryCount(tryCount);
    Array.from({length:tryCountNum}).forEach(() => {
      cars.forEach(car => car.move());
      cars.forEach(car => Console.print(car.result()));
      Console.print("");
    })

    //5.최종 결과 출력
     const maxPosition = Math.max(...cars.map(car => car.position));
     const winners = cars
          .filter(car => car.position === maxPosition)
          .map(car => car.carName);

      Console.print(`최종 우승자 : ${winners.join(", ")}`);
    }catch(error){
      //5.예외처리
      Console.print(error.message);
      throw error;
    }
    

  }

  async getCarNames(){
    //1.1 자동차 이름 입력받기
    Console.print("경주할 자동차 이름을 작성하세요.(이름은 쉼표(,)를 기준으로 구분)");
    const input = await Console.readLineAsync("");
    return input;
  }

  async getTryCount(){
    //1.2 시도 횟수 입력받기
    Console.print("시도할 횟수는 몇 회인가요?");
    const input = await Console.readLineAsync("");

    return input;
  }

  parseCarNames(carNames){
    carNames = carNames.trim();
    if (!carNames.includes(",")) {
      throw new Error("[ERROR] 자동차 이름은 쉼표(,)로 구분해야 합니다.");
    }
    //2.1 쉼표(,)를 이용한 문자열 분리
    const names = carNames.split(",").map((name) => name.trim());

    if (names.some((name) => name.length === 0 || name.length > 5)) {
      throw new Error("[ERROR] 자동차 이름은 1~5자 사이여야 합니다.");
    }
    
    return names;
  }
  parseTryCount(tryCountNum){
    const num = tryCountNum;
    if(!tryCountNum){
      throw new Error("[ERROR] 값을 입력해야 합니다.");
    }
    if(isNaN(num) || num <= 0){
      throw new Error("[ERROR] 시도 횟수는 양의 숫자여야 합니다.");
    }
    return num;
  }
}

export default App;
