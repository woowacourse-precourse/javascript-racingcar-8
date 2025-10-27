import { Console, Random } from "@woowacourse/mission-utils";

const MOVE_THRESHOLD = 4;
const MIN_RANDOM = 0;
const MAX_RANDOM = 9;

export const carGame = {
    
    async start(namesInput, tryCountInput) {
        const names = String(namesInput)
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);
    

    let tryCount = parseInt(String(tryCountInput), 10);
    if(!Number.isFinite(tryCount) || tryCount < 1){
        tryCount = 1;
    }

    if (names.length === 0) {
        Console.print("\n실행결과");
        Console.print("최종 우승자 : ");
        return;
    };

    const distances = {};
    names.forEach(name => (distances[name] = 0));


    Console.print("\n실행결과");


    // 게임 시작
    for(let i = 0; i < tryCount; i += 1) {
        names.forEach((name) => {
            const r = Random.pickNumberInRange(MIN_RANDOM, MAX_RANDOM);
            if (r >= MOVE_THRESHOLD) distances[name] += 1;
        });

        carGame.printRoundResult(names, distances);
    }

    // 우승자 
    const max = Math.max(...names.map((n) => distances[n]));
    const winners = names.filter((n) => distances[n] === max);
    Console.print(`최종 우승자 : ${winners.join(", ")}`);
},
    
    // 자동차 상태 
    printRoundResult (names,distances){
    for (const name of names) {
        const dash = "-".repeat(distances[name]);
        Console.print(`${name} : ${dash}`);
    }
    Console.print("");
    },
};
