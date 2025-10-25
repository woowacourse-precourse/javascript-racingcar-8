import { MESSAGES } from '../constants/messages.js';
import Output from '../IO/Output.js';

class OutputView {
  constructor() {
    this.output = new Output();
  }

  printResultMessage() {
    this.output.printMessage(MESSAGES.RESULT);
  }

  printRaceStatus(cars) {
    cars.forEach((car) => {
      const progressBar = '-'.repeat(car.position);
      this.output.printMessage(`${car.name} : ${progressBar}`);
    });
    this.output.printMessage('');
  }

  printWinners(winners) {
    const winnerStr = winners.join(', ');
    this.output.printMessage(`${MESSAGES.WINNER} ${winnerStr}`);
  }

  printError(message) {
    this.output.printMessage(message);
  }
}
export default OutputView;
