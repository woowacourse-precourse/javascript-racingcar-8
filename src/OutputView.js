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
};

export default OutputView;