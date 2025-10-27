// 질문 -> 입력 -> 입력값 반환하는 역할

import { Console } from '@woowacourse/mission-utils';

// InpulView 객체 정의 -> 입력과 관련된 함수들을 객체 안에 묶어둘 용도
const InputView = {
    // 1. 자동차 이름을 입력받는 함수
    // async 키워드를 붙여 이 함수가 비동기 작업을 포함함을 알림.
    async readCarNames(){
        // 1-1. 사용자에게 질문을 출력.
        Console.print('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)');

        // 1-2. await를 사용해 사용자 입력을 기다림.
        // 사용자가 "pobi,woni,jun"을 입력하고 엔터를 치면,
        // carNames 변수에 "pobi,woni,jun" 문자열이 저장됨.
        const carNames = await Console.readLineAsync(''); // 질문은 위에서 print로 했으니까 빈 문자열

        // 1-3. 입력받은 문자열을 반환.
        return carNames;
    },

    // 2. 시도할 횟수를 입력받는 함수
    async readTryCount(){
        // 2-1. 사용자에게 질문을 출력한다.
        Console.print('시도할 횟수는 몇 회인가요?');

        // 2-2. 사용자 입력을 기다린다.
        // 사용자가 "5"를 입력하면, tryCount 변수에 "5" 문자열이 저장됨.
        const tryCount = await Console.readLineAsync('');

        // 2-3. 입력받은 문자열을 반환.
        return tryCount;
    },
};

export default InputView;