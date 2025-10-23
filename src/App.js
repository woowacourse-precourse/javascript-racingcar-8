import RacingController from "./Servieces/RacingController.js";
import Prompt from "./Ui/prompt.js";

class App {
  async run() {
    const prompt = new Prompt()

    const carNames = await prompt.inputName()
    const times = await prompt.inputTime()

    const controller = new RacingController(carNames, times)
    controller.run() 
  }
}

export default App;
