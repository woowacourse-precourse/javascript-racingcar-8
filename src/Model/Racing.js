import { MissionUtils } from "@woowacourse/mission-utils"
import ERROR from "../Constants/Error"

class Racing { 
    #board
    #nameIndex = 0
    #locationIndex = 1

    constructor(carNames, time) {
        const carNameTokens = this.#splitString(carNames)
        this.time = time
        this.#board = this.#appendScores(carNameTokens)
    }

    getBoard() {
        return this.#board
    }

    /* 함수 테스트 위한 setter 함수 */
    setBoard(board) {
        this.#board = board
    }

    #splitString(string) {
        let carNames = string.split(',')
        let cars = []
        for (let car of carNames) {
            const carName = this.#trimCarName(car)
            cars.push(carName)
        }
        return cars
    }

    #trimCarName(car) {
        const carName = car.trim()
        if (carName.length === 0) throw new Error(ERROR.UNDEFINED_CAR_NAME)
        return carName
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
            if (this.#determineMove() === true) car[this.#locationIndex] += 1
        } 
    }

    #getLeaderLocation() { 
        return Math.max.apply(null, this.#board.map((car) => car[this.#locationIndex]));
    }
    
    checkWinner() {
        const leaderCurrent = this.#getLeaderLocation()
        let winner = []
        for (const car of this.#board) {
            if (car[this.#locationIndex] === leaderCurrent) winner.push(car[this.#nameIndex])
        }
        return winner
    }
}

export default Racing