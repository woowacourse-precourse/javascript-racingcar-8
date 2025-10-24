import { MissionUtils } from "@woowacourse/mission-utils";

class InputOutput {
    // 자동차 이름 입력 받기
    static async readCarNames() {
        const userInput = await MissionUtils.Console.readLineAsync('경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n');
        return userInput.split(',').map(name => name.trim());
    }

    // 시도 횟수 입력 받기
    static async readTryCount() {
        const userInput = await MissionUtils.Console.readLineAsync('시도할 회수는 몇 회인가요?\n');
        return parseInt(userInput, 10);
    }

    // 메시지 출력하기
    static print(message) {
        MissionUtils.Console.print(message);
    }
}


export default InputOutput;