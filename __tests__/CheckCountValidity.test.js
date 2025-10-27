import { checkCountValidity } from '../src/utils/Validation/CheckCountValidity.js';

describe('경주 정보 수집 - 시도 횟수 검증', () => {
	test('정상적인 시도 횟수를 입력했을 때 숫자로 반환', () => {
		const input = '5';
		const result = checkCountValidity(input);

		expect(result).toBe(5);
	});

	test('1회 시도할 때 정상 처리', () => {
		const input = '1';
		const result = checkCountValidity(input);

		expect(result).toBe(1);
	});

	test('큰 숫자를 입력했을 때 정상 처리', () => {
		const input = '1000';
		const result = checkCountValidity(input);

		expect(result).toBe(1000);
	});

	test('숫자가 아닌 값을 입력했을 때 에러 발생', () => {
		const input = 'abc';

		expect(() => checkCountValidity(input)).toThrow('숫자를 입력해주세요.');
	});

	test('빈 문자열을 입력했을 때 에러 발생', () => {
		const input = '';

		expect(() => checkCountValidity(input)).toThrow('숫자를 입력해주세요.');
	});

	test('0을 입력했을 때 에러 발생', () => {
		const input = '0';

		expect(() => checkCountValidity(input)).toThrow(
			'최소 1회 이상 시도해주세요.'
		);
	});

	test('음수를 입력했을 때 에러 발생', () => {
		const input = '-1';

		expect(() => checkCountValidity(input)).toThrow(
			'최소 1회 이상 시도해주세요.'
		);
	});

	test('소수점을 입력했을 때 에러 발생', () => {
		const input = '5.5';

		expect(() => checkCountValidity(input)).toThrow('숫자를 입력해주세요.');
	});

	test('공백이 포함된 숫자를 입력했을 때 에러 발생', () => {
		const input = ' 5 ';

		expect(() => checkCountValidity(input)).toThrow('숫자를 입력해주세요.');
	});
});
