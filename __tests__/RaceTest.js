import { MissionUtils } from '@woowacourse/mission-utils';
import Car from '../src/Car.js';
import Race from '../src/Race.js';

describe('Race 클래스 테스트', () => {
  test('Race 클래스는 초기 상태를 올바르게 설정해야 한다.', () => {
    const cars = [new Car('pobi'), new Car('woni')];
    const race = new Race(cars, 1);

    expect(race.cars).toEqual(cars);
    // expect(race.races).toEqual([]);
    expect(race.tryCount).toEqual(1);
  });

  test('runRound() 실행 시 각 자동차가 이동 한다.', () => {
    const cars = [new Car('pobi'), new Car('woni')];
    const race = new Race(cars, 1);

    const mockFn = jest.spyOn(MissionUtils.Random, 'pickNumberInRange');
    mockFn.mockReturnValueOnce(5).mockReturnValueOnce(2);

    race.runRound();

    expect(cars[0].position).toBe(1);
    expect(cars[1].position).toBe(0);

    mockFn.mockRestore();
  });

  // test('runRound() 실행 시 races 배열에 라운드별 결과가 저장된다.', () => {
  //   const cars = [new Car('pobi'), new Car('woni')];
  //   const race = new Race(cars, 2);

  //   const mockFn = jest.spyOn(MissionUtils.Random, 'pickNumberInRange');
  //   mockFn.mockReturnValueOnce(5).mockReturnValueOnce(3).mockReturnValueOnce(7).mockReturnValueOnce(2);

  //   race.runRound();

  //   expect(race.races.length).toBe(2);

  //   expect(race.races[0]).toEqual({ pobi: 5, woni: 3 });
  //   expect(race.races[1]).toEqual({ pobi: 7, woni: 2 });
  //   expect(race.races).toEqual([
  //     { pobi: 5, woni: 3 },
  //     { pobi: 7, woni: 2 },
  //   ]);

  //   mockFn.mockRestore();
  // });

  test('getWinners()는 최종 우승자를 반환한다.', () => {
    const pobi = new Car('pobi');
    const woni = new Car('woni');
    const jun = new Car('jun');

    pobi.position = 1;
    woni.position = 2;
    jun.position = 3;

    const race = new Race([pobi, woni, jun], 1);

    const winners = race.getWinners();

    expect(winners).toEqual(['jun']);
  });

  test('getWinners()는 동점이 여러 명인 경우 우승자를 모두 반환한다.', () => {
    const pobi = new Car('pobi');
    const woni = new Car('woni');
    const jun = new Car('jun');

    pobi.position = 1;
    woni.position = 3;
    jun.position = 3;

    const race = new Race([pobi, woni, jun], 1);

    const winners = race.getWinners();

    expect(winners).toEqual(['woni', 'jun']);
  });
});
