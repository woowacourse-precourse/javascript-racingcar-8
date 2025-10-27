import { Console } from "@woowacourse/mission-utils";

class Car {
    constructor(name) {
        this.name = name;
        this.count = 0;
    }
}

class App {
    async run() {
        let names = await Console.readLineAsync(
            "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
        );
        names = names.split(",");
        const cars = names.map((name) => new Car(name));

        let attempts = await Console.readLineAsync(
            "시도할 횟수는 몇 회인가요?\n"
        );
        attempts = +attempts;
    }
}

export default App;
