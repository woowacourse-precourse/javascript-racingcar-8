import RacingGame from "../src/RacingGame";
import {Random} from '@woowacourse/mission-utils';

const mockRandom=(numbers)=>{
    Random.pickNumberInRange=jest.fn();
    numbers.reduce((acc,num)=>{
        return acc.mockReturnValueOnce(num);

    },Random.pickNumberInRange);
};

describe('RacingGame 테스트',()=>{
        test('우승자 판별 (단독 우승)',()=>{
            mockRandom([4,3,9]);
            const game=new RacingGame(['pobi','woni','jun']);

            game.playRound();

            expect(game.getWinners()).toEqual(['pobi','jun']);
        });

})