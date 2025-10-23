class RacingStore {
    constructor(carNames) {
        this.carNames = carNames 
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

    start() {
        const carNames = this.splitString()
        const board = this.appendScores(carNames)
        console.log(board)
    }    
}

export default RacingStore