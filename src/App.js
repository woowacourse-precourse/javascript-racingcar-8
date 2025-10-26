import RacingStore from "./Model/RacingStore.js"
import Prompt from "./Ui/prompt.js"
import PromptValidator from "./Validator/PromptValidator.js"

class App {
  async run() {
    const prompt = new Prompt()

    const carNames = await prompt.inputName()
    const times = await prompt.inputTime()

    const promptValidator = new PromptValidator(carNames, times)
    const racing = new RacingStore(carNames, times)
    
    // 검증
    promptValidator.run()

    racing.makeDashboard()

    prompt.printBoardNotification()
    // 레이싱 횟수만큼 시도
    for (let i = 0; i < times; i++) {
      racing.startRacing()
      prompt.printBoard(racing.board)
    }

    const winners = racing.checkWinner()
    prompt.printResult(winners)
  }
}

export default App
