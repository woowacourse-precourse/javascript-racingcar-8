# javascript-racingcar-precourse

## 🎯 학습 목표

- 여러 역할을 수행하는 큰 함수를 단일 역할을 수행하는 작은 함수로 분리한다.
- 테스트 도구를 사용하여 프로그램이 제대로 작동하는지 검증한다.
- 1주차 공통 피드백을 최대한 반영한다.

---

## 📁 프로젝트 구조

```
📦 racingcar/
├── 📂 src/
│   ├── 📂 models/
│   │   └── Car.js                  # 자동차 객체 정의 (상태 + 동작)
│   │
│   ├── 📂 services/
│   │   ├── RaceEngine.js           # 경주 로직(라운드 진행, 우승 판정 등)
│   │   ├── InputValidator.js       # 입력값 검증
│   │   ├── NameParser.js           # 이름 문자열 파싱
│   │   ├── CarFactory.js           # 이름 배열 → Car 배열 생성
│   │   └── RandomProvider.js       # MissionUtils.Random 래핑
│   │
│   ├── 📂 views/
│   │   ├── InputView.js            # Console.readLineAsync() 래핑
│   │   └── OutputView.js           # 결과/오류 출력
│   │
│   ├── 📂 controllers/
│   │   └── RacingController.js     # 전체 프로그램 오케스트레이션
│   │
│   ├── App.js                      # 진입점 (run() 실행)
│   └── constants.js                # 공통 상수 (예: 전진 기준값, 에러 메시지 등)
│
├── 📂 __tests__/                    # Jest 테스트 폴더
│   ├── Car.test.js
│   ├── RaceEngine.test.js
│   ├── InputValidator.test.js
│   ├── NameParser.test.js
│   └── Controller.integration.test.js
│
├── package.json
├── README.md
└── .gitignore
```

---

## 📌 구현할 기능 목록

### 🧩 Model

#### 🚗 Car

- [x] 자동차의 이름과 현재 위치를 보관한다. `Car.name: string, Car.position: number`
- [x] 자동차는 항상 위치 0에서 시작한다. `constructor(name: string)`
- [x] 자동차를 정확히 1칸 전진시킨다. `advance(): void`
- [x] 자동차의 이름을 읽어온다. `Car.getName(): string`
- [x] 자동차의 현재 위치를 읽어온다. `getPosition(): number`

---

### ⚙️ Service

#### RandomProvider

- [x] 0~9 범위의 정수를 하나 생성한다. `pick0to9(): number`

#### RaceEngine

- [x] 규칙(0~9 중 4 이상)으로 전진 여부를 판단한다. `shouldAdvance(): boolean`
- [x] 한 라운드를 진행하고 스냅샷을 반환한다. `playRound(cars: Car[]): RoundSnapshot`
- [x] 최종 우승자(동점 포함)를 계산한다. `findWinners(cars: Car[]): string[]`

#### ParsingService

- [x] 자동차 이름 문자열을 쉼표(,)를 기준으로 분할하고 각 토큰을 trim하여 배열로 반환한다. → `parseCarNames(input: string): string[]`  
       예) `' pobi , woni , jun '` → `['pobi', 'woni', 'jun']`
- [x] 사용자로 부터 받은 '시도할 횟수' 문자열의 앞뒤 공백을 제거한다. → `parseAttemptCount(input: string): string`  
       예) `' 5 '` → `5`

#### InputValidator

- [x] 자동차 이름(문자열)로 된 배열의 형식을 검증한다. → `validateCarNames(carNames: string[]): void`
- [x] 단일 자동차 이름의 규칙을 검증한다(길이 ≤ 5, 빈 문자열 금지). → `validateEachCarName(carName: string): void`
- [x] 시도 횟수 입력값을 검증한다(1 이상의 정수).
      → `validateAttemptCount(raw: string): void`

#### CarFactory

- [x] 이름 목록으로 자동차 배열을 생성한다. → `toCars(names: string[]): Car[]`
      예) `['pobi', 'woni', 'jun']` → `[Car('pobi'), Car('woni'), Car('jun')]`

-

### 💬 View (I/O)

#### InputView

- [x] 프롬프트를 출력하고 한 줄 입력을 비동기로 받는다. `readLine(prompt: string): Promise<string>`

#### OutputView

- [ ] 입력 받은 문자열을 출력한다. → `print(text: string): void`
- [x] "실행 결과" 헤더를 출력한다. → `printExecutionHeader(): void`
- [x] 한 라운드의 결과를 출력한다. → `printRoundResult(snapshot: RoundSnapshot): void`
- [x] 최종 우승자 목록을 출력한다. → `printWinners(names: string[]): void`
- [x] 에러 메시지를 출력한다(`[ERROR]`로 시작). → `printError(message: string): void`

---

### 🎮 Controller

#### RaceController

- [ ] 사용자로부터 자동차 이름을 입력받아 검증 후 `Car[]`로 반환한다. → `getCarsFromUserInput(): Promise<Car[]>`
- [ ] 사용자로부터 시도할 횟수를 입력받아 파싱 → 검증 → 숫자로 반환한다. → `getAttemptCountFromUserInput(): Promise<number>`
- [ ] 지정된 횟수만큼 라운드를 진행하고 각 라운드 결과를 즉시 출력한다. → `race(cars: Car[], attempts: number): void`
- [ ] 우승자가 누구인지 찾고 그 결과를 화면에 출력한다. → `announceWinners(cars: Car[]): void`
- [ ] 프로그램 전 과정을 오케스트레이션한다(입력→파싱→검증→생성→경주→우승자 발표). → `start(): Promise<void>`

---

### 🚀 App (Entry)

- [ ] 컨트롤러를 생성하고 실행한다. `App.run(): Promise<void>`

---

### ⚠️ 오류 처리 (공통)

- [ ] 검증 실패 시 `[ERROR]`로 시작하는 메시지로 예외를 던진다(추가 진행 중단).

---

## 🧪 테스트 항목 예시

- [ ] 자동차 이름 검증(빈값, 길이 초과 등)
- [ ] 시도 횟수 검증(비정수, 음수 등)
- [ ] 전진 조건(난수 4 이상) 정확성
- [ ] 우승자 동점 처리
- [ ] 출력 형식(공백, 콜론, 쉼표 구분) 검증
- [ ] 예외 발생 시 `[ERROR]` 출력 및 종료 확인

---

## 📝 커밋 컨벤션 (Angular Style)

| Type       | Description                            |
| ---------- | -------------------------------------- |
| `feat`     | 새로운 기능 추가                       |
| `fix`      | 버그 수정                              |
| `refactor` | 코드 리팩터링                          |
| `test`     | 테스트 코드 추가/수정                  |
| `style`    | 코드 포맷팅, 세미콜론 등 비기능적 변경 |
| `docs`     | 문서 수정 (README 등)                  |

---
