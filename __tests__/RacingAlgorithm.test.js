import { racingAlgorithm } from '../src/utils/Racing/RacingAlgorithm.js';
import { MissionUtils } from '@woowacourse/mission-utils';

jest.mock('@woowacourse/mission-utils', () => ({
	MissionUtils: {
		Random: {
			pickNumberInRange: jest.fn(),
		},
	},
}));

describe('경주 알고리즘', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	test('4 이상의 값이 나올 때 true 반환 (전진)', () => {
		MissionUtils.Random.pickNumberInRange.mockReturnValue(4);

		const result = racingAlgorithm();
		expect(result).toBe(true);
		expect(MissionUtils.Random.pickNumberInRange).toHaveBeenCalledWith(
			0,
			9
		);
	});

	test('4 미만의 값이 나올 때 false 반환 (정지)', () => {
		MissionUtils.Random.pickNumberInRange.mockReturnValue(3);

		const result = racingAlgorithm();
		expect(result).toBe(false);
		expect(MissionUtils.Random.pickNumberInRange).toHaveBeenCalledWith(
			0,
			9
		);
	});

	test('경계값 테스트 - 4일 때 true 반환', () => {
		MissionUtils.Random.pickNumberInRange.mockReturnValue(4);

		const result = racingAlgorithm();
		expect(result).toBe(true);
	});

	test('경계값 테스트 - 3일 때 false 반환', () => {
		MissionUtils.Random.pickNumberInRange.mockReturnValue(3);

		const result = racingAlgorithm();
		expect(result).toBe(false);
	});

	test('최대값 9일 때 true 반환', () => {
		MissionUtils.Random.pickNumberInRange.mockReturnValue(9);

		const result = racingAlgorithm();
		expect(result).toBe(true);
	});

	test('최소값 0일 때 false 반환', () => {
		MissionUtils.Random.pickNumberInRange.mockReturnValue(0);

		const result = racingAlgorithm();
		expect(result).toBe(false);
	});

	test('여러 번 호출 시 각각 다른 결과 반환 가능', () => {
		MissionUtils.Random.pickNumberInRange
			.mockReturnValueOnce(4)
			.mockReturnValueOnce(2)
			.mockReturnValueOnce(7);

		expect(racingAlgorithm()).toBe(true);
		expect(racingAlgorithm()).toBe(false);
		expect(racingAlgorithm()).toBe(true);
	});
});
