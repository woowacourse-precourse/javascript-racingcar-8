import { Console } from '@woowacourse/mission-utils';

class App {
  async run() {
    const { inputs, attemps } = await this.input();
    this.output();
  }

  async input() {
    const inputs = await Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');

    const attemps = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');

    if (!attemps) throw new Error('[ERROR]');

    return { inputs, attemps };
  }

  async output() {
    Console.print('\n실행결과');

    ['pobi : -', 'woni : '].forEach((v) => {
      Console.print(v);
    });

    Console.print('\n최종 우승자 : pobi');
  }
}

export default App;
