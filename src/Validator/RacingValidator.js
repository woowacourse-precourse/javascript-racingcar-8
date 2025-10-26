import ERROR from "../Constants/Error"

class RacingValidator {
    constructor(names) {
        this.names = names
    }

    overLength(car) {
        if (car.length > 5) throw new Error(ERROR.OVER_FIFTH_LENGTH)
    }

    checkName(carArray) {
        const carArr = carArray.split(",")
        for (const car of carArr) this.overLength(car)
    }

    run() {
        this.checkName(this.names)
    }
}

export default RacingValidator