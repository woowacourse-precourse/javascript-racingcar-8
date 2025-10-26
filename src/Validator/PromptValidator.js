import ERROR from "../Constants/Error"

class PromptValidator {
    constructor(names, times) {
        this.names = names
        this.times = times
    }

    overLength(car) {
        if (car.length > 5) throw new Error(ERROR.OVER_FIFTH_LENGTH)
    }

    checkName(carArray) {
        const carArr = carArray.split(",")
        for (const car of carArr) this.overLength(car)
    }

    checkTime() {
        if (isNaN(this.times) || this.times <= 0) throw new Error(ERROR.NOT_NUMBER_TIME)
    }

    run() {
        this.checkName(this.names)
        this.checkTime()
    }
}

export default PromptValidator