import { racingAlgorithm } from './RacingAlgorithm.js';
import { MissionUtils } from '@woowacourse/mission-utils';

export function racing(carNames, tryCount) {
	const records = _initRecords(carNames);

	for (let round = 0; round < tryCount; round++) {
		_executeRound(records, carNames);
		_displayRoundResult(records);
	}
	return records;
}

//초기화
function _initRecords(carNames) {
	const records = {};
	carNames.forEach((carName) => {
		records[carName] = [];
	});
	return records;
}

function _executeRound(records, carNames) {
	carNames.forEach((carName) => {
		const moveResult = racingAlgorithm();
		records[carName].push(moveResult);
	});
}

function _displayRoundResult(records) {
	Object.entries(records).forEach(([carName, results]) => {
		const display = results.map((result) => (result ? '-' : '')).join('');
		MissionUtils.Console.print(`${carName} : ${display}`);
	});
	MissionUtils.Console.print('');
}
