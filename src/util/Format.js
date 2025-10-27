import MESSAGES from "../constants/messages.js";

class Format {
  static progressLine(name, position) {
    let progressBar = "";
    let step = 0;
    while (step < position) {
      progressBar += "-";
      step += 1;
    }
    return `${name} : ${progressBar}`;
  }

  static winnersLine(winnerNames) {
    const joined = winnerNames.join(", ");
    return `${MESSAGES.TEXT.WINNERS_PREFIX}${joined}`;
  }
}

export default Format;
