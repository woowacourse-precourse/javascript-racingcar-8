import { checkCarValidity } from '../src/utils/Validation/CheckCarValidity.js';
import { checkCountValidity } from '../src/utils/Validation/CheckCountValidity.js';

describe('경주 정보 수집 - 통합 검증', () => {
	test('자동차 이름과 시도 횟수를 모두 정상적으로 검증했을 때', () => {
		const carNameInput = 'pobi,woni,jun';
		const tryCountInput = '5';

		const carNames = checkCarValidity(carNameInput);
		const tryCount = checkCountValidity(tryCountInput);

		expect(carNames).toEqual(['pobi', 'woni', 'jun']);
		expect(tryCount).toBe(5);
	});

	test('자동차 이름 검증 실했을 때', () => {
		const carNameInput = 'pobi,javaji';
		const tryCountInput = '3';

		expect(() => checkCarValidity(carNameInput)).toThrow(
			'자동차 이름은 5자리 이하로 입력해주세요.'
		);
		expect(() => checkCountValidity(tryCountInput)).not.toThrow();
	});

	test('시도 횟수 검증 실패했을 때', () => {
		const carNameInput = 'pobi,woni';
		const tryCountInput = '0';

		expect(() => checkCarValidity(carNameInput)).not.toThrow();
		expect(() => checkCountValidity(tryCountInput)).toThrow(
			'최소 1회 이상 시도해주세요.'
		);
	});

	test('모든 검증이 실패했을 때', () => {
		const carNameInput = 'pobi,javaji';
		const tryCountInput = 'abc';

		expect(() => checkCarValidity(carNameInput)).toThrow(
			'자동차 이름은 5자리 이하로 입력해주세요.'
		);
		expect(() => checkCountValidity(tryCountInput)).toThrow(
			'숫자를 입력해주세요.'
		);
	});
});
