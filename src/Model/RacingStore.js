import { MissionUtils } from "@woowacourse/mission-utils"

class RacingStore {
    constructor(carNames, time) {
        this.carNames = carNames
        this.time = time 
    }

    splitString() {
        let carNames = this.carNames.split(',')
        let cars = []
        for (let car of carNames) {
            car = car.trim()
            cars.push(car)
        }
        return cars
    }

    appendScores(cars) {
        let board = []
        for (let car of cars) board.push([car, 0])
        return board
    }

    forwardCar() {
        const number = MissionUtils.Random.pickNumberInRange(0, 9)
        if (number >= 4) return true
    }

    startRacing(board) {
        for (const car of board) {
            if (this.forwardCar() === true) {
                console.log(car[1])
                car[1] += 1
            } 
        } 
    }

    repeatRacing(board, time) {
        while(time > 0) {
            console.log(time)
            this.startRacing(board)
            time -= 1
        }    
    }

    start() {
        const carNames = this.splitString()
        let board = this.appendScores(carNames)
        this.repeatRacing(board, this.time)
        console.log(board)
    }    
}

export default RacingStore