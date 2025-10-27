
import {GAME_RULES} from './Constants.js';

class Car{
    #name;
    #position;

    constructor(name){
        this.#name=name;
        this.#position=0;
    }

    move(randomNumber){
        if(randomNumber>=GAME_RULES.MOVE_FORWARD_CONDITION){
            this.#position+=1;
        }
    }

    getName(){
        return this.#name;
    }

    getPosition(){
        return this.#position;
    }
}
export default Car;