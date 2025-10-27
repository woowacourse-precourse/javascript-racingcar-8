import { checkCarValidity } from '../src/utils/Validation/CheckCarValidity.js';

describe('경주 정보 수집 - 자동차 이름 검증', () => {
	test('자동차 이름 입력값을 정상적으로 입력했을 때 배열로 반환', () => {
		const input = 'pobi,woni,jun';
		const result = checkCarValidity(input);

		expect(result).toEqual(['pobi', 'woni', 'jun']);
	});

	test('자동차 이름이 5자 이하일 때 정상 처리', () => {
		const input = 'car1,car2,car3';
		const result = checkCarValidity(input);

		expect(result).toEqual(['car1', 'car2', 'car3']);
	});

	test('자동차 이름이 5자 초과일 때 에러 발생', () => {
		const input = 'pobi,javaji,woni';

		expect(() => checkCarValidity(input)).toThrow(
			'자동차 이름은 5자리 이하로 입력해주세요.'
		);
	});

	test('쉼표로 구분되지 않을 때 에러 발생', () => {
		const input = 'pobi woni jun';

		expect(() => checkCarValidity(input)).toThrow(
			'자동차 이름은 쉼표(,)로 구분해주세요.'
		);
	});

	test('자동차가 1대일 때 에러 발생', () => {
		const input = 'pobi,';

		expect(() => checkCarValidity(input)).toThrow(
			'자동차는 최소 2대 이상이어야 합니다.'
		);
	});

	test('빈 문자열이 포함된 경우 필터링', () => {
		const input = 'pobi,,woni';
		const result = checkCarValidity(input);

		expect(result).toEqual(['pobi', 'woni']);
	});

	test('공백만 있는 경우 필터링', () => {
		const input = 'pobi, ,woni';
		const result = checkCarValidity(input);

		expect(result).toEqual(['pobi', 'woni']);
	});

	test('모든 자동차 이름이 5자 정확히 일 때 정상 처리', () => {
		const input = 'car12,car34,car56';
		const result = checkCarValidity(input);

		expect(result).toEqual(['car12', 'car34', 'car56']);
	});
});
