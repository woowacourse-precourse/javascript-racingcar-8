import { MissionUtils } from '@woowacourse/mission-utils';
import RacingController from '../src/controller/racingController.js';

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

describe('RacingController 클래스 테스트', () => {
  test('정상적인 게임 흐름을 처리한다', async () => {
    const logSpy = getLogSpy();
    mockQuestions(['pobi,woni', '2']);
    mockRandoms([4, 5, 3, 4]);

    const controller = new RacingController();
    await controller.run();

    const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
    expect(logs).toContain('pobi : -');
    expect(logs).toContain('woni : -');
    expect(logs).toContain('최종 우승자 : woni');
  });

  test('공동 우승자를 출력한다', async () => {
    const logSpy = getLogSpy();
    mockQuestions(['pobi,woni', '1']);
    mockRandoms([5, 5]);

    const controller = new RacingController();
    await controller.run();

    const logs = logSpy.mock.calls.map(call => call[0]).join('\n');
    expect(logs).toContain('최종 우승자 : pobi, woni');
  });

  test('잘못된 자동차 이름 입력 시 예외를 발생시킨다', async () => {
    mockQuestions(['toolongname']);

    const controller = new RacingController();
    await expect(controller.run()).rejects.toThrow('[ERROR]');
  });

  test('빈 자동차 이름 입력 시 예외를 발생시킨다', async () => {
    mockQuestions(['pobi,,jun']);

    const controller = new RacingController();
    await expect(controller.run()).rejects.toThrow('[ERROR]');
  });

  test('중복된 자동차 이름 입력 시 예외를 발생시킨다', async () => {
    mockQuestions(['pobi,woni,pobi']);

    const controller = new RacingController();
    await expect(controller.run()).rejects.toThrow('[ERROR]');
  });

  test('잘못된 시도 횟수 입력 시 예외를 발생시킨다', async () => {
    mockQuestions(['pobi,woni', 'abc']);

    const controller = new RacingController();
    await expect(controller.run()).rejects.toThrow('[ERROR]');
  });

  test('0 이하의 시도 횟수 입력 시 예외를 발생시킨다', async () => {
    mockQuestions(['pobi,woni', '0']);

    const controller = new RacingController();
    await expect(controller.run()).rejects.toThrow('[ERROR]');
  });
});
