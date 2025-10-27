import { MissionUtils } from "@woowacourse/mission-utils"

class Racing { 
    #board

    constructor(carNames, time) {
        const carNameTokens = this.#splitString(carNames)
        this.time = time
        this.#board = this.#appendScores(carNameTokens)
    }

    getBoard() {
        return this.#board
    }

    #splitString(string) {
        let carNames = string.split(',')
        let cars = []
        for (let car of carNames) {
            car = car.trim()
            cars.push(car)
        }
        return cars
    }

    #appendScores(cars) {
        let board = []
        for (let car of cars) board.push([car, 0])
        return board
    }

    #determineMove() {
        const number = MissionUtils.Random.pickNumberInRange(0, 9)
        return number >= 4
    }

    startRacing() {
        for (const car of this.#board) {
            if (this.#determineMove() === true) car[1] += 1
        } 
    }

    #getLeaderLocation() {
        const idx = 1; 
        return Math.max.apply(null, this.board.map((car) => car[idx]));
    }
    
    checkWinner() {
        const leaderCurrent = this.#getLeaderLocation()
        let winner = []
        for (const car of this.#board) {
            if (car[1] === leaderCurrent) winner.push(car[0])
        }
        return winner
    }
}

export default Racing