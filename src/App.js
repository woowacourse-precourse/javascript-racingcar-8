import { Console } from "@woowacourse/mission-utils";
import RacingGame from "./RacingGame.js";
import InputValidator from "./InputValidator.js";

class App {
  async run() {
    try{
      const validator = new InputValidator();
      const cars = await Console.readLineAsync("경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n");
      const carsList = cars.split(",").map(car => car.trim());
      validator.validateCarNames(carsList);
    
      const attempts = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");
      const attemptsNumber = parseInt(attempts);
      validator.validateAttempts(attemptsNumber);


      const racingGame = new RacingGame();
      const carPositions = racingGame.runRace(carsList, attemptsNumber);
      
      const winners = racingGame.determineWinners(carsList, carPositions);
      racingGame.resultWinners(winners);
      
    } catch(error){
      Console.print(error.message);
      throw error;
   
    }
  }
}

export default App;
