# javascript-racingcar-precourse

## 1. 처음은 App.js에 테스트가 통과하는 코드를 작성하는걸 목표로!

- 경주할 자동차 이름과 시도할 횟수를 입력받는다.
- 경주할 자동차의 이름을 키로, 현재 위치를 벨류로 갖는 오브젝트를 만든다.
- 시도 횟수에 따라 매회 랜덤하게 자동차들의 위치를 변경하고 실행 결과를 출력한다.
- 최종 우승자를 출력한다.

## 2. MVC적용하여 구현

### 설계

src/
├── models/
│ ├── Car.js
│ └── RacingGame.js
├── views/
│ ├── InputView.js
│ └── OutputView.js
└── App.js (Controller)

**tests**/
├── models/
│ ├── Car.test.js
│ └── RacingGame.test.js
├── views/
│ ├── InputView.test.js
│ └── OutputView.test.js
└── ApplicationTest.js

### 구현

- [x] Car, RacingGame 모델 구현
- [x] 모델 테스트 작성
- [ ] OutputView 테스트 작성
- [ ] OutputView 구현
- [ ] InputView 테스트 작성
- [ ] InputView 구현
- [ ] App.js 구현
