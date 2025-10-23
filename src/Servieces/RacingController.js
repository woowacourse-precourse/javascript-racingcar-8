import ERROR from "../Constants/Error.js"
import RacingStore from "../Model/RacingStore.js"

class RacingController {
    constructor(names, time) {
        this.names = names
        this.time = time
    }

    overLength(car) {
        console.log(car.length)
        if (car.length > 5) throw new Error(ERROR.OVER_FIFTH_LENGTH)
    }

    checkName(carArray) {
        for (const car of carArray) this.overLength(car)
    }

    run() {
        const racingStore = new RacingStore(this.names, this.time)
        racingStore.start()
    }
}

export default RacingController