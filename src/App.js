import { MissionUtils } from '@woowacourse/mission-utils';
import { ValidationUtils } from './utils/Validation/index.js';
import { RacingCarUtils } from './utils/Racing/index.js';
class App {
	async run() {
		const carNameInput = await MissionUtils.Console.readLineAsync(
			'경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)'
		);
		const carNames = ValidationUtils.checkCarValidity(carNameInput);
		const tryCountInput = await MissionUtils.Console.readLineAsync(
			'시도할 횟수는 몇 회인가요?'
		);
		const tryCount = ValidationUtils.checkCountValidity(tryCountInput);
		const records = RacingCarUtils.racing(carNames, tryCount);
		const winnerList = RacingCarUtils.calculateWinner(records);
		MissionUtils.Console.print(`최종 우승자: ${winnerList.join(', ')}`);
	}
}
export default App;
