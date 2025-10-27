import InputView from "./InputView";
import OutputView from "./OutputView";
import Validator from "./Validator";
import RacingGame from "./RacingGame";
import { PROMPT_MESSAGES,ERROR_MESSAGES } from "./Constants";
class App {
  #game;
  #attemptCount;

  async run() {
    try{
      await this.setupGame();
      this.playGame();
      this.showResults();
    }catch(error){
      OutputView.printMessage(error.message);
      throw error;
    }
  }

  async setupGame(){
    const carNames=await this.getValidCarNames();
    this.#attemptCount = await this.getValidAttemptCount();

    this.#game = new RacingGame(carNames);
  }

  playGame(){
    OutputView.printMessage(PROMPT_MESSAGES.RESULT_HEADER);

    for (let i = 0; i < this.#attemptCount; i++) {
      this.#game.playRound();
      OutputView.printRoundResult(this.#game.getRoundResult());
    }
  }
  showResults(){
    const winners=this.#game.getWinners();
    OutputView.printWinners(winners);
  }

  async getValidCarNames(){
    const carNames=await InputView.readCarNames();
    Validator.validateCarNames(carNames);
    return carNames;
  }

  async getValidAttemptCount(){
    const attemptCount = await InputView.readAttemptCount(); 
    Validator.validateAttemptCount(attemptCount);
    return attemptCount;
  }
}

export default App;
