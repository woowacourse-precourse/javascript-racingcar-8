import { Console } from "@woowacourse/mission-utils";

const OutputView={
    printRoundResult(roundResult){
        roundResult.forEach(car=>{
            const hyphens='-'.repeat(car.position);
            Console.print(`${car.name} : ${hyphens}`);
        });
        Console.print('');
    },

    printWinners(winners){
        const winnerString=winners.join(', ');
        Console.print(`최종 우승자 : ${winnerString}`);
    },

    printMessage(message){
        Console.print(message);
    }
};
export default OutputView;