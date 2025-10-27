import App from '../src/App.js';
import { ERROR_MESSAGES } from '../src/constant/errorMessages.js';

import { mockQuestions } from '../src/util/mock.js';

describe('에러 예외처리 테스트', () => {
  test.each([
    [
      '자동차 이름이 1자 미만인',
      ['pobi,,woni'],
      ERROR_MESSAGES.INVALID_CAR_NAME,
    ],
    [
      '자동차 이름이 5자 초과인',
      ['pobi,woni,javaji'],
      ERROR_MESSAGES.INVALID_CAR_NAME,
    ],
    [
      '자동차 이름이 중복인',
      ['pobi,woni,pobi'],
      ERROR_MESSAGES.DUPLICATED_CAR_NAME,
    ],
    [
      '시도 횟수가 숫자가 아닌',
      ['pobi,woni', 'a'],
      ERROR_MESSAGES.INVALID_GAMECOUNT,
    ],
    [
      '시도 횟수가 0 이하인',
      ['pobi,woni', '0'],
      ERROR_MESSAGES.COUNT_MUST_BE_POSITIVE,
    ],
  ])(
    '에러 예외처리: %s 경우, 에러를 발생시킨다.',
    async (testName, inputs, expectedError) => {
      mockQuestions(inputs);

      const app = new App();

      await expect(app.run()).rejects.toThrow(expectedError);
    },
  );
});
