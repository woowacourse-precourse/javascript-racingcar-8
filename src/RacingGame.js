import { Console } from "@woowacourse/mission-utils";
import Car from "./Car.js";
import { validateNames, validateTryCount } from "./InputValidator.js";
import { getRandomNumber } from "./utils/RandomUtils.js";

class RacingGame {
    constructor() {
        this.cars = [];
        this.tryCount = 0;
    }

    async start() {
        try {
            const namesInput = await Console.readLineAsync(
                "경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)\n"
            );
            const tryCountInput = await Console.readLineAsync("시도할 횟수는 몇 회인가요?\n");

            const names = validateNames(namesInput);
            this.tryCount = validateTryCount(tryCountInput);

            this.cars = names.map((name) => new Car(name));

            Console.print("\n실행 결과");
            await this.runRace();
            this.printWinners();
        } catch (error) {
            if (error.message.startsWith("[ERROR]")) {
                throw error; // 테스트에서 rejects.toThrow('[ERROR]') 통과용
            }
        }
    }

    async runRace() {
        for (let i = 0; i < this.tryCount; i++) {
            this.cars.forEach((car) => {
                const random = getRandomNumber();
                car.move(random);
            });
            this.printRound();
        }
    }

    printRound() {
        this.cars.forEach((car) => {
            Console.print(`${car.name} : ${car.getPositionMark()}`);
        });
        Console.print(""); // 줄바꿈
    }

    printWinners() {
        const max = Math.max(...this.cars.map((c) => c.position));
        const winners = this.cars.filter((c) => c.position === max).map((c) => c.name);
        Console.print(`최종 우승자 : ${winners.join(", ")}`);
    }
}

export default RacingGame;
