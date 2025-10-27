import { Console } from "@woowacourse/mission-utils";
import Car from "./Car.js";

class App {
    async run() {
        let names = await Console.readLineAsync(
            "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
        );
        const cars = names
            .split(",")
            .map((name) => new Car(name))
            .filter((car) => car.name.trim() !== "");

        if (cars.length === 0) {
            throw new Error("[ERROR] 자동차를 한 개 이상 입력해야 합니다.");
        }

        if (cars.filter((car) => car.name.length > 5).length > 0) {
            throw new Error("[ERROR] 자동차 이름은 5자 이하여야 합니다.");
        }

        let attempts = await Console.readLineAsync(
            "시도할 횟수는 몇 회인가요?\n"
        );
        attempts = +attempts;

        if (isNaN(attempts)) {
            throw new Error("[ERROR] 시도 횟수에는 숫자만 입력해야 합니다.");
        }

        if (attempts <= 0 || attempts % 1 !== 0) {
            throw new Error(
                "[ERROR] 시도 횟수에는 양의 정수를 입력해야 합니다."
            );
        }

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
