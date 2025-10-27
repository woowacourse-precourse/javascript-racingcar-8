import {MissionUtils,Random} from "@woowacourse/mission-utils"
class Car{
    constructor(carName){
        this.carName = carName;
        this.position = 0;
    }
    move(){
        const randomNumber = MissionUtils.Random.pickNumberInRange(0,9);
        if(randomNumber > 3){
            this.position += 1;
        }
    }

    result(){
        return `${this.carName} : ${"-".repeat(this.position)}`;
    }
}
export default Car;