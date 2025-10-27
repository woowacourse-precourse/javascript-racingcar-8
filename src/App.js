import { Console } from '@woowacourse/mission-utils';

import CarRacing from './CarRacing.js';

class App {
  async run() {
    const { inputs, attemps } = await this.input();

    const carRacing = new CarRacing({ inputs, attemps });

    const races = carRacing.getRaces();
    const finalWinner = carRacing.getFinalWinner();

    this.output({ races, finalWinner });
  }

  async input() {
    const inputs = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');

    const attemps = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    if (!attemps) throw new Error('[ERROR]');

    return { inputs, attemps };
  }

  async output({ races, finalWinner }) {
    races.forEach((race) => {
      const raceResult = race.map((v) => `${v.name} : ${'-'.repeat(v.score)}`);

      raceResult.forEach((v) => {
        Console.print(`${v}\n`);
      });
    });

    Console.print(`\n최종 우승자 : ${finalWinner.join(',')}`);
  }
}

export default App;
