import {Console} from "@woowacourse/mission-utils"
class App {
  async run() {
    //1.자동차의 이름과 시도 횟수 입력 메소드 호출
    const carNames = await this.getCarNames();
    const tryCount = await this.getTryCount();

    //2.자동차 이름의 구분자 설정 메소드 호출
    const carList = this.parseCarNames(carNames);
    
    //3.전진 조건 로직처리
    const cars = carList.map((carName) => new Car(carName));

    Array.from({length:tryCount}).forEach(() => {
      cars.forEach(car => car.move());
      cars.forEach(car => Console.print(car.result()));
    })
    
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
    //2.1 쉼표(,)를 이용한 문자열 분리
    return carNames.split(",").map(name => name.trim());
  }

}

export default App;
