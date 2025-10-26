# 🏎️ javascript-racingcar-precourse

## 🎯 학습 목표

- 여러 역할을 수행하는 큰 함수를 단일 역할의 작은 함수로 분리한다.
- 테스트 도구(Jest)를 활용하여 기능 단위로 프로그램의 동작을 검증한다.
- MVC 구조를 이해하고, 입력-검증-비즈니스-출력의 흐름을 설계한다.
- 1주차 공통 피드백(Depth 제한, 네이밍, 상수 분리 등)을 준수한다.

<br><br><br>

---

## 📁 프로젝트 구조

```
📦 racingcar/
├── 📂 src/
│   ├── 📂 constants/
│   │   ├── errors.js           # 에러 메시지 상수
│   │   ├── rules.js            # 이름 길이, 전진 기준 등 규칙 상수
│   │   ├── prompts.js          # 사용자 입력 프롬프트 문구
│   │   ├── symbols.js          # 출력용 구분자 및 포맷 기호
│   │   └── titles.js           # 출력 제목 상수
│   │
│   ├── 📂 models/
│   │   └── Car.js              # 자동차 객체 (상태 + 동작)
│   │
│   ├── 📂 services/
│   │   ├── RaceEngine.js       # 경주 라운드 로직 및 우승자 판별
│   │   ├── InputValidator.js   # 사용자 입력값 검증
│   │   ├── ParsingService.js   # 문자열 입력 파싱
│   │   ├── CarFactory.js       # 이름 배열 → Car 배열로 변환
│   │   └── RandomProvider.js   # 무작위 값 제공 (MissionUtils Random 래핑)
│   │
│   ├── 📂 views/
│   │   ├── InputView.js        # 사용자 입력 처리 (readLineAsync)
│   │   └── OutputView.js       # 결과, 우승자, 오류 출력 담당
│   │
│   ├── 📂 controllers/
│   │   └── RaceController.js   # 전체 게임 로직 오케스트레이션
│   │
│   ├── App.js                  # 프로그램 실행 진입점
│   └── index.js                # 실행 스크립트 (App.run())
│
└── 📂 __tests__/                # Jest 테스트 폴더
```

<br><br><br>

---

## 🧭 프로그램 실행 흐름 (Sequence Diagram)

![시퀀스 다이어그램](./img/시퀀스.png)

<br><br><br>

---

## 📌 구현 기능 목록

### 🚗 Model — `Car`

- [x] 자동차의 이름과 현재 위치를 저장한다. → `Car.name`, `Car.position`
- [x] 자동차는 생성 시 항상 위치 0에서 시작한다.  
       예) `new Car('pobi')` → `{ name: 'pobi', position: 0 }`
- [x] 자동차는 한 칸 전진한다. → `advance()`
- [x] 자동차의 이름을 반환한다. → `getName()`
- [x] 자동차의 현재 위치를 반환한다. → `getPosition()`

---

### ⚙️ Service

#### 🎲 RandomProvider

- [x] 0~9 범위의 정수를 반환한다. → `pick0to9()`  
       예) `RandomProvider.pick0to9()` → `5`

#### 🏁 RaceEngine

- [x] 전진 여부를 결정한다 (랜덤 값 ≥ 4). → `shouldAdvance()`  
       예) `랜덤값 5 → true`, `랜덤값 2 → false`
- [x] 한 라운드를 진행하고 각 자동차의 상태 스냅샷을 반환한다. → `playRound(cars)`  
       예) `[Car('pobi',1), Car('woni',0)]` → `[{ name:'pobi', position:1 }, { name:'woni', position:0 }]`
- [x] 가장 멀리 간 자동차(복수 가능)를 우승자로 찾는다. → `findWinners(cars)`  
       예) `[Car('pobi',1), Car('woni',0)]` → `['pobi']`

#### 🧩 ParsingService

- [x] 자동차 이름 문자열을 쉼표(`,`) 기준으로 분할 후 trim한다. → `parseCarNames(input)`  
       예) `' pobi , woni , jun '` → `['pobi', 'woni', 'jun']`
- [x] 시도 횟수 입력의 앞뒤 공백을 제거한다. → `parseAttemptCount(input)`  
       예) `'  5  '` → `'5'`

#### ✅ InputValidator

- [x] 자동차 이름 배열을 검증한다. → `validateCarNames(carNames)`  
       (공백, 빈 문자열, 중복, 길이 초과 방지)
- [x] 단일 이름의 유효성을 검증한다. → `validateEachCarName(name)`
- [x] 시도 횟수를 검증한다 (1 이상의 정수). → `validateAttemptCount(raw)`  
       예) `'3'` → 통과, `'0'` → 에러

#### 🏭 CarFactory

- [x] 이름 배열로 자동차 배열을 생성한다. → `toCars(names)`  
       예) `['pobi','woni']` → `[Car('pobi'), Car('woni')]`

---

### 💬 View

#### InputView

- [x] 프롬프트를 출력하고 한 줄 입력을 비동기로 받는다. → `readLine(prompt)`  
       예) `'경주할 자동차 이름을 입력하세요.'` 출력 후 `'pobi,woni'` 입력 받음

#### OutputView

- [x] “실행 결과” 헤더를 출력한다. → `printExecutionHeader()`
- [x] 각 라운드 결과를 출력한다. → `printRoundResult(snapshot)`  
       예) `[{ name:'pobi', position:3 }]` → `"pobi : ---"`
- [x] 최종 우승자 목록을 출력한다. → `printWinners(names)`  
       예) `['pobi','woni']` → `"최종 우승자 : pobi, woni"`
- [x] `[ERROR]`로 시작하는 에러 메시지를 출력한다. → `printError(message)`

---

### 🎮 Controller — `RaceController`

- [x] 사용자로부터 자동차 이름을 입력받고 검증 후 `Car[]`로 반환한다.  
       → `getCarsFromUserInput()`  
       예) `'pobi,woni'` → `[Car('pobi'), Car('woni')]`
- [x] 시도 횟수를 입력받아 파싱 및 검증 후 숫자로 반환한다.  
       → `getAttemptCountFromUserInput()`  
       예) `'3'` → `3`
- [x] 지정된 횟수만큼 라운드를 진행하고 결과를 즉시 출력한다.  
       → `race(cars, attempts)`
- [x] 최종 우승자를 찾아 출력한다.  
       → `announceWinners(cars)`
- [x] 프로그램 전체 흐름을 오케스트레이션한다.  
       → `start()`  
       (입력 → 파싱 → 검증 → 생성 → 레이스 → 우승자 발표)

---

### 🚀 App (Entry)

- [x] `RaceController`를 생성하고 프로그램을 실행한다. → `App.run()`  
       예)
  ```js
  const app = new App();
  await app.run();
  ```

<br><br><br>

---

## 💭 느낀점

### 1️⃣ 마감 압박의 무서움

이번 과제를 진행하면서 **마감 압박의 무서움**을 제대로 느꼈습니다.  
2주차 과제를 결코 쉬엄쉬엄 하진 않았지만, 테스트 코드 작성이 익숙하지 않은 상태에서  
공부하고 → 작성하고 → 구현하고 → 다시 테스트하는 과정을 반복하다 보니  
어느새 제출 마감 기한이 훌쩍 다가와 있더라구요.

사실 2주차를 넘기지 못하고 전사(?)할까봐 두려웠습니다 😭  
그 과정에서 “개발자에게는 강한 멘탈이 필요하다”는 걸 뼈저리게 느꼈습니다.

---

### 2️⃣ 테스트 코드의 힘

테스트 코드가 주는 **심리적 안정감**이 이렇게 큰 줄 몰랐습니다.  
처음에는 테스트 코드가 익숙하지 않아서  
“이거 왜 짜는 거지? 오히려 개발 시간만 늘어나는 거 아닌가?”  
하는 생각이 들었지만, 프로젝트를 진행하면서 생각이 완전히 바뀌었습니다.

테스트 코드가 있으니 **예외 상황을 미리 예측할 수 있고**,  
**리팩토링 시 사이드 이펙트도 잡아주어서** 코드 수정이 훨씬 자신있게 진행되었습니다.

다만, 내가 작성한 테스트 코드가 “잘 작성된 테스트 코드”인지는 확신이 없었기에,  
다음 주 코드 리뷰에서 다른 사람들의 테스트 방식을 보며 더 배우고 싶다고 느꼈습니다.

---

### 3️⃣ 테스트 코드 작성 중의 고민들

#### (1) TDD의 순서에 대한 혼란

사실 테스트 코드를 짤 수 있다는 건 이미 머릿속에 구현이 되어 있다는 뜻인데,  
그럼 결국 **“(머릿속)구현 → 테스트 코드 작성 → 구현”** 순서가 되는 건데  
TDD는 그 반대로 **“테스트 → 구현”** 방식의 개발 방법을 의미하는 것 같아  
이 부분에서 내가 뭘 잘못 접근하고 있는 건 아닌지 스스로 많이 고민했습니다.

#### (2) 상향식 vs 하향식

테스트에 익숙하지 않아 처음에는 **상향식(로우레벨부터)** 으로 진행했는데,  
점점 익숙해지면서 “아, TDD의 진짜 취지는 **하향식 설계**구나”를 깨달았습니다.  
다음 주에는 꼭 **하향식 접근**으로 프로젝트를 진행해보고 싶습니다.

#### (3) 테스트 코드의 독립성

이번 과제의 테스트들은 약간 통합 테스트에 가까웠습니다.  
다음주에 리팩토링을 진행하면서 **Mocking**을 적극적으로 활용해,  
다른 모듈이나 메서드에 의존하지 않는 **진짜 독립적인 단위 테스트**를  
작성해보고 싶습니다.

---
