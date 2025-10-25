import { MissionUtils } from "@woowacourse/mission-utils"

class RacingStore {
    constructor(carNames, time) {
        this.carNames = carNames
        this.time = time
        this.board = []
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

    startRacing() {
        for (const car of this.board) {
            if (this.forwardCar() === true) car[1] += 1 
        } 
    }

    makeDashboard() {
        const carNames = this.splitString()
        this.board = this.appendScores(carNames)
        return this.board
    }

    checkLeaderCurrent() {
        const idx = 1; 
        const max = Math.max.apply(null, this.board.map((car) => car[idx]));
        return max;
    }
    
    checkWinner() {
        const leaderCurrent = this.checkLeaderCurrent()
        let winner = []
        for (const car of this.board) {
            if (car[1] === leaderCurrent) winner.push(car[0])
        }
        return winner
    }
}

export default RacingStore