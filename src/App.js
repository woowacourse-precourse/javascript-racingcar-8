import { Console } from "@woowacourse/mission-utils";

class App {
  async run() {
    const strOfCars = await Console.readLineAsync(
      "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
    );
    const carList = getCarList(strOfCars); // 차 목록을 반환
    const numOfRace = await Console.readLineAsync(
      "시도할 횟수는 몇 회인가요?\n"
    );
    const raceResult = playRace(numOfRace, carList); //전진횟수 배열을 반환
    const winner = getWinner(raceResult); //우승자 배열을 반환
    printWinner(winner);
  }
}

export default App;
