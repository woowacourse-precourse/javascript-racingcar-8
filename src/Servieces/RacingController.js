class RacingController {
    constructor(names, time) {
        this.names = names
        this.time = time
    }

    overLength(car) {
        if (car.length > 5) throw new Error
    }

    checkName(carArray) {
        for (const car of carArray) this.overLength(car)
    }

    run() {
        this.checkName(this.names)
    }
}

export default RacingController