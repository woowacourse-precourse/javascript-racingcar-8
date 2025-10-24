import { MissionUtils } from '@woowacourse/mission-utils';
import App from '../src/App.js';

const mockQuestions = (inputs) => {
  MissionUtils.Console.readLineAsync = jest.fn();
  MissionUtils.Console.readLineAsync.mockImplementation(() => {
    const input = inputs.shift();
    return Promise.resolve(input);
  });
};

const mockRandoms = (numbers) => {
  MissionUtils.Random.pickNumberInRange = jest.fn();
  numbers.forEach((number) => {
    MissionUtils.Random.pickNumberInRange.mockReturnValueOnce(number);
  });
};

const getLogSpy = () => {
  const logSpy = jest.spyOn(MissionUtils.Console, 'print');
  logSpy.mockClear();
  return logSpy;
};

describe('App 클래스 테스트', () => {
  test('정상적인 게임을 실행한다', async () => {
    const logSpy = getLogSpy();
    mockQuestions(['pobi,woni', '1']);
    mockRandoms([5, 5]);

    const app = new App();
    await app.run();

    const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
    expect(logs).toContain('최종 우승자');
  });

  test('잘못된 입력 시 에러 메시지를 출력하고 예외를 던진다', async () => {
    const logSpy = getLogSpy();
    mockQuestions(['toolongname']);

    const app = new App();

    await expect(app.run()).rejects.toThrow();

    const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
    expect(logs).toContain('[ERROR]');
    expect(logs).toContain('5자 이하');
  });

  test('중복된 이름 입력 시 에러 메시지를 출력하고 예외를 던진다', async () => {
    const logSpy = getLogSpy();
    mockQuestions(['pobi,woni,pobi']);

    const app = new App();

    await expect(app.run()).rejects.toThrow();

    const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
    expect(logs).toContain('[ERROR]');
    expect(logs).toContain('중복');
  });

  test(
      '잘못된 시도 횟수 입력 시 에러 메시지를 출력하고 예외를 던진다',
      async () => {
        const logSpy = getLogSpy();
        mockQuestions(['pobi,woni', 'abc']);

        const app = new App();

        await expect(app.run()).rejects.toThrow();

        const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
        expect(logs).toContain('[ERROR]');
      });

  test(
      '0 이하 시도 횟수 입력 시 에러 메시지를 출력하고 예외를 던진다',
      async () => {
        const logSpy = getLogSpy();
        mockQuestions(['pobi,woni', '0']);

        const app = new App();

        await expect(app.run()).rejects.toThrow();

        const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
        expect(logs).toContain('[ERROR]');
        expect(logs).toContain('1 이상');
      });
});
