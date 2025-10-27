import Racing from '../src/Model/Racing.js'
import { MissionUtils } from "@woowacourse/mission-utils"

jest.mock("@woowacourse/mission-utils")

describe('Racing 클래스 테스트', () => {
    beforeEach(() => {
        jest.clearAllMocks()
    })

    describe('생성자 테스트', () => {
        test('공백을 포함한 자동차 이름들과 횟수를 이용하여 보드를 생성한다.', () => {
            const racing = new Racing('  pobi,woni', 5)
            expect(racing.board).toEqual([
                ['pobi', 0],
                ['woni', 0]
            ])
        })
    })

    describe('경주 시작 테스트', () => {
        test('자동차가 전진 조건을 만족하면 전진한다', () => {
            MissionUtils.Random.pickNumberInRange.mockReturnValue(5)
            const racing = new Racing('pobi', 1)
            
            racing.startRacing()
            
            expect(racing.board).toEqual([['pobi', 1]])
        })

        test('전진 조건을 만족한 자동차만 전진해야 한다', () => {
            const racing = new Racing('pobi,woni', 1)
            MissionUtils.Random.pickNumberInRange
                .mockReturnValueOnce(4)  
                .mockReturnValueOnce(3)  
            
            racing.startRacing()
            
            expect(racing.board).toEqual([
                ['pobi', 1],
                ['woni', 0]
            ])
        })
    })

    describe('우승자 선정 테스트', () => {
        test('가장 앞선 자동차의 위치를 반환한다', () => {
            const racing = new Racing('pobi,woni,jun', 1)
            racing.board = [
                ['pobi', 3],
                ['woni', 5],
                ['jun', 2]
            ]
            
            expect(racing.getLeaderLocation()).toBe(5)
        })

        test('우승자가 한 명일 때 해당 이름을 반환 해야 한다.', () => {
            const racing = new Racing('pobi,woni,jun', 1)
            racing.board = [
                ['pobi', 3],
                ['woni', 5],
                ['jun', 2]
            ]
            
            expect(racing.checkWinner()).toEqual(['woni'])
        })

        test('공동 우승자가 여러 명일 때 모든 이름을 콤마를 구분자로 두고 반환해야 한다.', () => {
            const racing = new Racing('pobi,woni,jun', 1)
            racing.board = [
                ['pobi', 5],
                ['woni', 5],
                ['jun', 2]
            ]
            
            expect(racing.checkWinner()).toEqual(['pobi', 'woni'])
        })
    })
})