import { MissionUtils } from '@woowacourse/mission-utils';
import { RacingCarUtils } from './utils/index.js';
class App {
	async run() {
		const carNameInput = await MissionUtils.Console.readLineAsync(
			'경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)'
		);
		const carNames = RacingCarUtils.checkCarValidity(carNameInput);
		const tryCountInput = await MissionUtils.Console.readLineAsync(
			'시도할 횟수는 몇 회인가요?'
		);
		const tryCount = RacingCarUtils.checkCountValidity(tryCountInput);
	}
}
export default App;
