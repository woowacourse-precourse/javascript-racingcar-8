import { Console, MissionUtils } from "@woowacourse/mission-utils";

export default class Car {
    constructor(name) {
        this.name = name;
        this.count = 0;
    }

    try() {
        if (MissionUtils.Random.pickNumberInRange(0, 9) >= 4) {
            this.count++;
        }
    }
    print() {
        Console.print(`${this.name} : ${"-".repeat(this.count)}`);
    }
}
