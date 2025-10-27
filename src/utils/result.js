import { Console } from '@woowacourse/mission-utils';

export function printResult(cars) {
    cars.forEach((car) => {
        Console.print(`${car.name} : ${'-'.repeat(car.position)}`);
    });
    Console.print('');
}

export function getWinners(cars) {
    const max = Math.max(...cars.map((car) => car.position));
    return cars.filter((car) => car.position === max).map((car) => car.name);
}
