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
        names = names.split(",");
        const cars = names.map((name) => new Car(name));

        let attempts = await Console.readLineAsync(
            "시도할 횟수는 몇 회인가요?\n"
        );
        attempts = +attempts;

        Console.print("\n실행 결과");
        for (let i = 0; i < attempts; i++) {
            for (let j = 0; j < cars.length; j++) {
                cars[j].try();
                cars[j].print();
            }
            Console.print("");
        }

        const max = Math.max(...cars.map((car) => car.count));
        const winners = cars.reduce((winners, car) => {
            if (car.count === max) {
                winners.push(car.name);
            }

            return winners;
        }, []);
        Console.print(`최종 우승자 : ${winners.join(", ")}`);
    }
}

export default App;
