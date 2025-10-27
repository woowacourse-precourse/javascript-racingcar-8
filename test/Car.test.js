import Car from '../src/Car.js';

describe('Car 테스트',()=>{
    test('4 이상일 때 전진한다',()=>{
        const car=new Car('pobi');
        car.move(4);
        expect(car.getPosition()).toBe(1);
        });

    test('3 이하일 때 멈춘다',()=>{
        const car=new Car('pobi');
        car.move(3);
        expect(car.getPosition()).toBe(0);
    });
});