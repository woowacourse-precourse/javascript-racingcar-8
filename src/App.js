import { Console, MissionUtils } from "@woowacourse/mission-utils";

class Car {
    constructor(name) {
        this.name = name;
        this.count = 0;
    }

    try() {
        if (MissionUtils.Random.pickNumberInRange(0, 9) >= 4) {
            this.count++;
        }
    }
    print() {
        Console.print(`${this.name} : ${"-".repeat(this.count)}`);
    }
}

class App {
    async run() {
        let names = await Console.readLineAsync(
            "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
        );
        const cars = names.split(",").map((name) => new Car(name));

        let attempts = await Console.readLineAsync(
            "시도할 횟수는 몇 회인가요?\n"
        );
        attempts = +attempts;

        Console.print("\n실행 결과");
        for (let i = 0; i < attempts; i++) {
            this.race(cars);
        }

        Console.print(`최종 우승자 : ${this.getWinners(cars)}`);
    }

    race(cars) {
        for (let j = 0; j < cars.length; j++) {
            cars[j].try();
            cars[j].print();
        }
        Console.print("");
    }

    max(cars) {
        return Math.max(...cars.map((car) => car.count));
    }

    getWinners(cars) {
        return cars
            .filter((car) => car.count === this.max(cars))
            .map((car) => car.name)
            .join(", ");
    }
}

export default App;
