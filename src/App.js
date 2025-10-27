import { Console } from '@woowacourse/mission-utils';

import CarRacing from './CarRacing.js';

import { INPUT, OUTPUT } from './constants.js';

class App {
  async run() {
    try {
      const { inputs, attemps } = await this.input();

      const carRacing = new CarRacing({ inputs, attemps });

      const races = carRacing.getRaces();
      const finalWinner = carRacing.getFinalWinner();

      this.output({ races, finalWinner });
    } catch (err) {
      throw Error(`[ERROR] ${err}`);
    }
  }

  async input() {
    const inputs = await Console.readLineAsync(`${INPUT.INPUT_CAR_NAME}\n`);

    const attemps = await Console.readLineAsync(`${INPUT.INPUT_ATTEMPS}\n`);

    if (!attemps) throw new Error('[ERROR]');

    return { inputs, attemps };
  }

  async output({ races, finalWinner }) {
    Console.print(`\n${OUTPUT.EXECUTION_RESULT}`);

    races.forEach((race) => {
      const raceResult = race.map((v) => `${v.name} : ${'-'.repeat(v.score)}`);

      raceResult.forEach((v) => {
        Console.print(`${v}\n`);
      });
    });

    Console.print(`\n${OUTPUT.FINAL_RESULT} : ${finalWinner.join(',')}`);
  }
}

export default App;
