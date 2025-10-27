import App from "../src/App.js";
import { MissionUtils } from "@woowacourse/mission-utils";

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();

  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();

  numbers.reduce((acc, number) => {
    return acc.mockReturnValueOnce(number);
  }, MissionUtils.Random.pickNumberInRange);
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, "print");
  logSpy.mockClear();
  return logSpy;
};

function getDummyInputs(cars, attemps) {
  return [cars.join(','), attemps];
}

function getDummyLogs(races, finalWinner) {
  return [
    ...races.flatMap((v) => v).map((race) => `${race.name} : ${'-'.repeat(race.score)}`),
    `최종 우승자 : ${finalWinner.join(',')}`,
  ];
}

function getDummyMockRandoms(races) {
  return races.flatMap((v) => v).map((race) => race.number);
}

describe('자동차 경주', () => {
  describe('정상', () => {
    test('최종 우승자 얻기 계산(하드코딩)', async () => {
      // given
      const cars = ['pobi', 'woni'];
      const attemps = 3;

      const finalWinner = 'woni';
      const races = [
        [
          { name: 'pobi', score: 0, number: 1 },
          { name: 'woni', score: 6, number: 9 },
        ],
        [
          { name: 'pobi', score: 5, number: 8 },
          { name: 'woni', score: 0, number: 2 },
        ],
        [
          { name: 'pobi', score: 0, number: 2 },
          { name: 'woni', score: 2, number: 5 },
        ],
      ];

      const inputs = ['pobi,woni', '3'];
      const logs = [
        'pobi : ',
        'woni : ------',

        'pobi : -----',
        'woni : ',

        'pobi : ',
        'woni : --',

        '최종 우승자 : woni',
      ];
      const logSpy = getLogSpy();

      mockQuestions(inputs);
      mockRandoms([1, 9, 8, 2, 2, 5]);

      // when
      const app = new App();
      await app.run();

      // then
      logs.forEach((log) => {
        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
      });
    });

    test('최종 우승자 얻기 계산(함수)', async () => {
      // given
      const cars = ['pobi', 'woni'];
      const attemps = 3;

      const finalWinner = ['woni'];
      const races = [
        [
          { name: 'pobi', score: 0, number: 1 },
          { name: 'woni', score: 6, number: 9 },
        ],
        [
          { name: 'pobi', score: 5, number: 8 },
          { name: 'woni', score: 0, number: 2 },
        ],
        [
          { name: 'pobi', score: 0, number: 2 },
          { name: 'woni', score: 2, number: 5 },
        ],
      ];

      const inputs = getDummyInputs(cars, attemps);
      const logs = getDummyLogs(races, finalWinner);
      const logSpy = getLogSpy();

      mockQuestions(inputs);
      mockRandoms(getDummyMockRandoms(races));

      // when
      const app = new App();
      await app.run();

      // then
      logs.forEach((log) => {
        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
      });
    });

    test('최종 우승자가 여러명인 경우', async () => {
      // given
      const cars = ['pobi', 'woni', 'java'];
      const attemps = 1;

      const finalWinner = ['woni', 'java'];
      const races = [
        [
          { name: 'pobi', score: 0, number: 1 },
          { name: 'woni', score: 6, number: 9 },
          { name: 'java', score: 6, number: 9 },
        ],
      ];

      const inputs = getDummyInputs(cars, attemps);
      const logs = getDummyLogs(races, finalWinner);
      const logSpy = getLogSpy();

      mockQuestions(inputs);
      mockRandoms(getDummyMockRandoms(races));

      // when
      const app = new App();
      await app.run();

      // then
      logs.forEach((log) => {
        expect(logSpy).toHaveBeenCalledWith(expect.stringContaining(log));
      });
    });
  });

  describe('예외', () => {
    test("자동차 이름이 5자 이하인 경우", async () => {
      // given
      const inputs = ["pobi,javaji", 1];
      mockQuestions(inputs);
  
      // when
      const app = new App();
  
      // then
      await expect(app.run()).rejects.toThrow("[ERROR]");
    });
  });
});
