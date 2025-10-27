// 질문 -> 입력 -> 입력값 반환하는 역할
import { Console } from '@woowacourse/mission-utils';
import Validator from './Validator.js';

const InputView = {
    async readCarNames(){
        Console.print('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)');
        const carNames = await Console.readLineAsync('');

        // 값 반환 전 검사 통과
        Validator.validateCarNames(carNames);

        return carNames;
    },

    async readTryCount(){
        Console.print('시도할 횟수는 몇 회인가요?');
        const tryCount = await Console.readLineAsync('');

        // 값 반환 전 검사 통과
        Validator.validateTryCount(tryCount);
        return tryCount;
    },
};

export default InputView;