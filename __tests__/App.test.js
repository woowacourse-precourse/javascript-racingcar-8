import { MissionUtils } from '@woowacourse/mission-utils';
import App from '../src/App.js';

describe('RacingCar - Integration Test', () => {
  test('자동차 경주 전체 흐름 테스트', async () => {
    const inputs = ['pobi,woni,jun', '5'];
    const outputs = [];

    jest
      .spyOn(MissionUtils.Console, 'readLineAsync')
      .mockResolvedValueOnce(inputs[0])
      .mockResolvedValueOnce(inputs[1]);
    jest
      .spyOn(MissionUtils.Console, 'print')
      .mockImplementation((message) => outputs.push(message));
    jest.spyOn(MissionUtils.Random, 'pickNumberInRange').mockReturnValue(4);

    const app = new App();
    await app.run();

    expect(outputs).toContain('최종 우승자 : pobi, woni, jun');
  });
});
