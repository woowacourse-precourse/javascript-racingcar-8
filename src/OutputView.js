import { Console } from '@woowacourse/mission-utils';

const OutputView = {
    printStartMessage(){
        Console.print('\n실행 결과');
    },

    /**
     * 한 라운드의 실행 결과를 출력.
     * @param {Car[]} cars - 현재 라운드의 Car 객체 배열
     */

    printRoundResult(cars){
        cars.forEach(car => {
            const name = car.getName();
            const position = car.getPosition();

            // 위치를 하이픈 문자열로 변환.
            const progressBar = '-'.repeat(position);

            Console.print(`${name} : ${progressBar}`);
        });

        Console.print('');
    },

    /**
     * 최종 우승자를 출력.
     * @param {string[]} winners - 우승자 이름의 배열
     */
    printWinners(winners){
        const winnerString = winners.join(', ');

        Console.print(`최종 우승자 : ${winnerString}`);
    },
};

export default OutputView;