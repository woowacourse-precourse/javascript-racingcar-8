import { racing } from '../src/utils/Racing/Racing.js';
import { calculateWinner } from '../src/utils/Racing/RacingResult.js';
import { racingAlgorithm } from '../src/utils/Racing/RacingAlgorithm.js';
import { MissionUtils } from '@woowacourse/mission-utils';

jest.mock('@woowacourse/mission-utils', () => ({
	MissionUtils: {
		Console: {
			print: jest.fn(),
		},
	},
}));

jest.mock('../src/utils/Racing/RacingAlgorithm.js', () => ({
	racingAlgorithm: jest.fn(),
}));

describe('경주 상황 중계', () => {
	beforeEach(() => {
		jest.clearAllMocks();
	});

	test('경주 실행 시 라운드별로 결과 출력', () => {
		const carNames = ['pobi', 'woni'];
		const tryCount = 2;

		racingAlgorithm
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(false);

		const records = racing(carNames, tryCount);
		const result = calculateWinner(records);

		expect(result).toEqual(['pobi']);

		expect(MissionUtils.Console.print).toHaveBeenCalledTimes(6);
		expect(MissionUtils.Console.print).toHaveBeenCalledWith('pobi : -');
		expect(MissionUtils.Console.print).toHaveBeenCalledWith('woni : ');
		expect(MissionUtils.Console.print).toHaveBeenCalledWith('pobi : -');
		expect(MissionUtils.Console.print).toHaveBeenCalledWith('woni : ');
	});

	test('단일 우승자 결정', () => {
		const carNames = ['pobi', 'woni', 'jun'];
		const tryCount = 3;

		racingAlgorithm
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(false);

		const records = racing(carNames, tryCount);
		const result = calculateWinner(records);

		expect(result).toEqual(['pobi']);
	});

	test('복수 우승자 결정', () => {
		const carNames = ['pobi', 'woni'];
		const tryCount = 2;

		racingAlgorithm
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(false);

		const records = racing(carNames, tryCount);
		const result = calculateWinner(records);
		expect(result).toEqual(['pobi', 'woni']);
	});

	test('모든 자동차가 전진하지 않을 때', () => {
		const carNames = ['pobi', 'woni'];
		const tryCount = 2;

		racingAlgorithm.mockReturnValue(false);

		const records = racing(carNames, tryCount);
		const result = calculateWinner(records);

		expect(result).toEqual(['pobi', 'woni']);
	});

	test('1라운드 경주', () => {
		const carNames = ['pobi', 'woni'];
		const tryCount = 1;

		racingAlgorithm.mockReturnValueOnce(true).mockReturnValueOnce(false);

		const records = racing(carNames, tryCount);
		const result = calculateWinner(records);

		expect(result).toEqual(['pobi']);
		expect(MissionUtils.Console.print).toHaveBeenCalledTimes(3);
	});

	test('3대 이상 자동차 경주', () => {
		const carNames = ['car1', 'car2', 'car3', 'car4'];
		const tryCount = 1;

		racingAlgorithm
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false)
			.mockReturnValueOnce(true)
			.mockReturnValueOnce(false);

		const records = racing(carNames, tryCount);
		const result = calculateWinner(records);

		expect(result).toEqual(['car1', 'car3']);
	});
});
