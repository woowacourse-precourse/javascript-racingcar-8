import { Console, Random } from '@woowacourse/mission-utils';

class App {
  async run() {
    try {
      const namesLine = await Console.readLineAsync(
        '경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n'
      );
      const names = this.#parseNames(namesLine);

      const attemptsLine = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
      const attempts = this.#parseAttempts(attemptsLine);

      const cars = names.map((name) => ({ name, distance: 0 }));

      Console.print('\n실행 결과');
      for (let i = 0; i < attempts; i++) {
        this.#raceOnce(cars);
        this.#printCars(cars);
        Console.print('');
      }

      const winners = this.#getWinners(cars);
      Console.print(`최종 우승자 : ${winners.join(', ')}`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err ?? '');
      const out = msg.startsWith('[ERROR]') ? msg : `[ERROR] ${msg}`;
      Console.print(out);
      throw new Error(out);
    }
  }

  #raceOnce(cars) {
    cars.forEach((car) => {
      const randomNum = Random.pickNumberInRange(0, 9);
      if (randomNum >= 4) {
        car.distance += 1;
      }
    });
  }

  #printCars(cars) {
    cars.forEach((car) => {
      Console.print(`${car.name} : ${'-'.repeat(car.distance)}`);
    });
  }

  #getWinners(cars) {
    const maxDistance = Math.max(...cars.map((car) => car.distance));
    const winners = cars.filter((car) => car.distance === maxDistance).map((car) => car.name);
    return winners;
  }

  #parseNames(raw) {
    const line = String(raw ?? '').trim();
    if (line === '') throw new Error('[ERROR] 자동차 이름을 입력해주세요.');

    const names = line.split(',').map((s) => s.trim());
    if (names.length === 0) throw new Error('[ERROR] 자동차 이름을 입력해주세요.');

    names.forEach((name) => {
      if (name.length === 0) throw new Error('[ERROR] 빈 이름은 허용되지 않습니다.');
      if (name.length > 5) throw new Error('[ERROR] 자동차 이름은 1~5자여야 합니다.');
    });

    return names;
  }

  #parseAttempts(raw) {
    const s = String(raw ?? '').trim();
    if (s === '') throw new Error('[ERROR] 시도 횟수를 입력해주세요.');

    const n = Number(s);
    if (!Number.isInteger(n)) throw new Error('[ERROR] 시도 횟수는 정수여야 합니다.');
    if (n < 1) throw new Error('[ERROR] 시도 횟수는 1 이상이어야 합니다.');

    return n;
  }
}

export default App;
