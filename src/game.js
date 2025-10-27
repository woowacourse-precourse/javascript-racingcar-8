import { Console } from '@woowacourse/mission-utils';
import { Car } from './model/Car.js';
import { validateNames, validateAttemptCount } from './utils/validation.js';
import { printResult, getWinners } from './utils/result.js';

class Game {
    async start(text) {
        if (!text) {
            throw new Error('[ERROR] 자동차 이름이 입력되지 않았습니다.');
        }

        let inputText = text.trim();
        const memberList = inputText.split(',').map((name) => name.trim());
        validateNames(memberList);

        const attemptCount = await Console.readLineAsync('시도할 횟수는 몇 회인가요?\n');
        validateAttemptCount(attemptCount);

        const cars = memberList.map((name) => new Car(name));
        Console.print('\n실행 결과');
        for (let i = 0; i < Number(attemptCount); i++) {
            cars.forEach((car) => car.move());
            printResult(cars);
        }

        const winners = getWinners(cars);
        Console.print(`최종 우승자 : ${winners.join(', ')}`);

        return attemptCount;
    }
}

export default Game;
