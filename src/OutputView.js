import {Console} from "@woowacourse/mission-utils";

const OutputView = {
    printRoundResult(rounds) {
        Console.print("\n실행 결과");
        rounds.forEach((round) => {
            round.forEach((car) => {
                Console.print(`${car.name} : ${"-".repeat(car.position)}`);
            });
            Console.print("");
        });
    },

    printWinners(winners) {
        Console.print(`최종 우승자 : ${winners.join(", ")}`);
    },

    printResult({rounds, winners}) {
        this.printRoundResult(rounds);
        this.printWinners(winners);
    },
};

export default OutputView;