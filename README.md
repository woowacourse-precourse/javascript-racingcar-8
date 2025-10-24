# javascript-racingcar-precourse
## 📋 목차
- [프로젝트 소개](#-프로젝트-소개)
- [핵심 설계 개념](#-핵심-설계-개념)
- [프로젝트 구조](#-프로젝트-구조)
- [동작 흐름](#-동작-흐름)
- [기능 목록](#-기능-목록)

---

## 🎯 프로젝트 소개

여러 대의 자동차가 경주를 벌이는 게임입니다. 각 자동차는 무작위로 전진하거나 멈추며, 
최종적으로 가장 멀리 간 자동차가 우승합니다.

### 게임 규칙
- 자동차 이름은 **5자 이하**만 가능합니다
- 각 라운드마다 0~9 사이의 무작위 값을 생성합니다
- 무작위 값이 **4 이상**이면 전진, **4 미만**이면 정지합니다
- 가장 멀리 간 자동차가 우승하며, **공동 우승**도 가능합니다

---

## 💡 핵심 설계 개념

### 1. MVC 패턴 적용

이 프로젝트는 **Model-View-Controller 패턴**을 엄격히 준수하여 설계되었습니다.

#### Model (비즈니스 로직)
- **Car.js**: 개별 자동차의 상태(이름, 위치)를 관리
- **RacingGame.js**: 게임 전체 상태와 로직을 관리

#### View (입출력 처리)
- **InputView.js**: 사용자 입력을 받는 책임
- **OutputView.js**: 결과를 출력하는 책임

#### Controller (흐름 제어)
- **RacingController.js**: Model과 View를 연결하고 게임 흐름을 제어

#### 기타 레이어
- **Validator**: 입력값 검증 로직 분리
- **Constants**: 상수 관리로 매직 넘버 제거

### 2. 불변성(Immutability) 원칙 적용 🔒

이 프로젝트의 **가장 중요한 설계 원칙**은 **JavaScript의 불변성 개념**입니다.

#### 불변성이란?
객체나 배열의 상태를 직접 변경하지 않고, **항상 새로운 복사본을 생성**하는 프로그래밍 기법입니다.

#### 왜 불변성이 중요한가?

1. **예측 가능성(Predictability)**: 함수가 원본 데이터를 변경하지 않아 부작용(side effect)이 없습니다
2. **디버깅 용이성**: 상태 변화를 추적하기 쉽습니다
3. **테스트 용이성**: 동일한 입력에 항상 동일한 출력을 보장합니다
4. **동시성 안전성**: 여러 곳에서 동일한 데이터를 참조해도 안전합니다

#### 불변성 구현 사례

##### 1) Car 클래스: 새 인스턴스 반환
```
// ❌ 나쁜 예: 원본 객체 수정 (가변)
move(randomValue) {
  if (randomValue >= 4) {
    this.#position++;  // 기존 객체의 상태를 직접 변경
  }
  return this;
}

// ✅ 좋은 예: 새 객체 반환 (불변)
move(randomValue) {
  if (this.#shouldMove(randomValue)) {
    return new Car(this.#name, this.#position + 1);  // 새 인스턴스 생성
  }
  return new Car(this.#name, this.#position);
}
```

**장점**: 원본 Car 객체는 그대로 유지되고, 이동한 새로운 Car 객체가 반환됩니다.

##### 2) RacingGame 클래스: 배열 불변성 유지
```
// ✅ map으로 새 배열 생성
playRound(randomGenerator) {
  const newCars = this.#cars.map(car => {  // 새 배열 생성
    const randomValue = randomGenerator();
    return car.move(randomValue);  // 각 car도 새 인스턴스
  });
  
  // 완전히 새로운 게임 상태 반환
  return new RacingGame(newCars.map(car => car.getName()));
}

// ✅ spread 연산자로 배열 복사
getCars() {
  return [...this.#cars];  // 얕은 복사로 원본 보호
}
```

**장점**: 
- 기존 게임 상태는 변경되지 않습니다
- 각 라운드의 상태를 독립적으로 관리할 수 있습니다
- 테스트 시 이전 상태와 비교가 쉽습니다

##### 3) Object.freeze()로 상수 보호
```
export const GAME_CONFIG = Object.freeze({
  MIN_RANDOM_VALUE: 0,
  MAX_RANDOM_VALUE: 9,
  MOVE_THRESHOLD: 4,
  MAX_CAR_NAME_LENGTH: 5,
});

// GAME_CONFIG.MOVE_THRESHOLD = 10;  // ❌ 런타임 에러 발생
```

**장점**: 실수로 상수를 변경하는 것을 방지합니다.

#### 불변성의 실제 효과

```
// 테스트 코드에서 불변성 검증
test('move 메서드는 원본 객체를 변경하지 않는다', () => {
  const car = new Car('pobi');
  const movedCar = car.move(5);
  
  expect(car.getPosition()).toBe(0);        // 원본 유지
  expect(movedCar.getPosition()).toBe(1);   // 새 객체는 변경됨
});
```

이렇게 불변성을 유지하면:
- **Controller에서 안전하게 이전 상태를 유지**할 수 있습니다
- **여러 라운드를 진행해도 데이터 무결성이 보장**됩니다
- **테스트 시 예상치 못한 상태 변경을 걱정할 필요가 없습니다**

---

## 📁 프로젝트 구조

```
src/
├── index.js
├── App.js                          # 애플리케이션 진입점
├── controller/
│   └── RacingController.js         # 게임 흐름 제어
├── model/
│   ├── Car.js                      # 자동차 도메인 모델
│   └── RacingGame.js               # 게임 도메인 모델
├── view/
│   ├── InputView.js                # 사용자 입력 처리
│   └── OutputView.js               # 결과 출력 처리
├── validator/
│   └── InputValidator.js           # 입력값 검증
└── constants/
    └── GameConstants.js            # 상수 관리

__tests__/
├── Car.test.js                     # Car 단위 테스트
├── RacingGame.test.js              # RacingGame 단위 테스트
├── InputValidator.test.js          # Validator 단위 테스트
├── RacingController.test.js        # Controller 통합 테스트
└── App.test.js                     # 전체 통합 테스트
```

### 각 레이어의 책임

#### 📦 Model Layer
**책임**: 비즈니스 로직과 데이터 관리
- `Car`: 자동차 개별 상태(이름, 위치) 관리, 이동 로직
- `RacingGame`: 게임 전체 상태 관리, 우승자 결정

**특징**:
- View, Controller를 의존하지 않음
- 순수한 비즈니스 로직만 포함
- 불변성 원칙 철저히 준수

#### 🖥️ View Layer
**책임**: 사용자와의 상호작용
- `InputView`: 사용자 입력 받기 (`Console.readLineAsync` 활용)
- `OutputView`: 결과 출력하기 (`Console.print` 활용)

**특징**:
- 비즈니스 로직을 포함하지 않음
- 단순히 입출력만 담당
- 출력 형식만 관리

#### 🎮 Controller Layer
**책임**: 전체 게임 흐름 제어
- Model과 View를 연결
- 사용자 입력 → 검증 → 게임 실행 → 결과 출력 순서 제어

**특징**:
- 비즈니스 로직은 Model에 위임
- 입출력은 View에 위임
- 오직 흐름 제어만 담당

#### ✅ Validator Layer
**책임**: 입력값 유효성 검증
- 자동차 이름 검증 (길이, 형식)
- 시도 횟수 검증 (숫자, 범위)

**특징**:
- 검증 로직을 Controller에서 분리
- 재사용 가능한 독립적인 모듈
- 명확한 에러 메시지 제공

#### 📌 Constants Layer
**책임**: 상수 관리
- 에러 메시지, 게임 설정, 출력 메시지 등

**특징**:
- 매직 넘버/문자열 제거
- `Object.freeze()`로 불변성 보장
- 유지보수 용이성 향상

---

## 🔄 동작 흐름

### 전체 실행 흐름

```
1. 사용자 입력 단계
   ┌────────────────────────────────────┐
   │ InputView.readCarNames()           │
   │ "pobi,woni,jun"                    │
   └─────────────┬──────────────────────┘
                 ▼
   ┌────────────────────────────────────┐
   │ InputValidator.validateCarNames()  │
   │ - 빈 값 검증                        │
   │ - 5자 이하 검증                     │
   │ ✅ ['pobi', 'woni', 'jun']         │
   └─────────────┬──────────────────────┘
                 ▼
   ┌────────────────────────────────────┐
   │ InputView.readAttemptCount()       │
   │ "5"                                │
   └─────────────┬──────────────────────┘
                 ▼
   ┌────────────────────────────────────┐
   │ InputValidator.validateAttemptCount│
   │ - 숫자 형식 검증                    │
   │ - 1 이상 검증                       │
   │ ✅ 5                               │
   └─────────────┬──────────────────────┘
                 ▼

2. 게임 초기화 단계
   ┌────────────────────────────────────┐
   │ new RacingGame(['pobi','woni','jun│
   │                                    │
   │ Car('pobi', 0)                     │
   │ Car('woni', 0)                     │
   │ Car('jun', 0)                      │
   └─────────────┬──────────────────────┘
                 ▼

3. 게임 진행 단계 (5라운드 반복)
   ┌────────────────────────────────────┐
   │ Round 1                            │
   │ ┌────────────────────────────────┐ │
   │ │ Random.pickNumberInRange(0,9)  │ │
   │ │ pobi: 5 → 전진 (position: 1)    │ │
   │ │ woni: 3 → 정지 (position: 0)    │ │
   │ │ jun: 7 → 전진 (position: 1)     │ │
   │ └────────────────────────────────┘ │
   │ OutputView.printRoundResult()      │
   │ pobi : -                           │
   │ woni :                             │
   │ jun : -                            │
   └─────────────┬──────────────────────┘
                 ▼
   ┌────────────────────────────────────┐
   │ Round 2                            │
   │ (불변성: 새로운 게임 상태 생성)           │
   └─────────────┬──────────────────────┘
    (Round 3, 4, 5 ...)
                 ▼
4.결과 산출 단계
    ┌────────────────────────────────────┐
    │ game.getWinners() │
    │ │
    │ 1. 모든 자동차의 최대 위치 찾기 │
    │ maxPosition = 4 │
    │ │
    │ 2. 최대 위치에 있는 자동차 찾기 │
    │ winners = ['pobi', 'jun'] │
    └───────────┬─────────────────--─────┘
                ▼
    ┌────────────────────────────────────┐
    │ OutputView.printWinners() │
    │ "최종 우승자 : pobi, jun" │
    └────────────────────────────────────┘
```

***

## 📝 기능 목록

### 🏗️ 프로젝트 설정
- [x] 프로젝트 초기 설정 및 상수 정의

### 🚗 Car (자동차 도메인)
- [x] 자동차 객체 생성 기능 (이름, 위치)
- [x] 자동차 전진/정지 로직 (무작위 값 4 이상/미만)

### 🏁 RacingGame (게임 도메인)
- [x] 게임 초기화 (여러 자동차 생성)
- [x] 라운드 진행 (모든 자동차 이동)
- [x] 우승자 결정 (최대 위치, 공동 우승 처리)

### ✅ InputValidator (입력 검증)
- [x] 자동차 이름 검증 (5자 이하, 빈 값, 중복 이름)
- [x] 시도 횟수 검증 (숫자, 1 이상, 빈 값)

### 🖥️ View (입출력)
- [x] 출력 기능 (라운드 결과, 우승자)
- [x] 입력 기능 (자동차 이름, 시도 횟수)

### 🎮 Controller (흐름 제어)
- [x] 게임 흐름 제어 (입력 → 검증 → 게임 실행 → 출력)
- [x] 예외 처리 (에러 발생 시 프로그램 종료)

### 🎯 Application
- [ ] 애플리케이션 통합 및 실행

***

## 🎨 주요 구현 내용

### 1. Car 클래스 (도메인 모델)

**핵심 책임**: 자동차의 상태(이름, 위치)와 이동 로직 관리
**설계 포인트**:
- ✅ **private 필드** (`#name`, `#position`)로 캡슐화
- ✅ **불변성 보장**: `move()` 메서드가 새 인스턴스 반환
- ✅ **단일 책임 원칙**: 자동차 관련 로직만 포함
- ✅ **getter만 제공**, setter 없음 (불변 객체)

### 2. RacingGame 클래스 (게임 관리)

**핵심 책임**: 여러 자동차의 경주 상태 관리 및 우승자 결정
**설계 포인트**:
- ✅ **배열 불변성 유지**: `map()`, `filter()` 사용
- ✅ **새 게임 상태 반환**: 기존 상태 변경 없음
- ✅ **우승자 결정 로직**: 최대 위치 기준
- ✅ **공동 우승 처리**: `filter()`로 모든 최대 위치 자동차 찾기

### 3. InputValidator 클래스 (검증 로직)

**핵심 책임**: 사용자 입력값의 유효성 검증
**설계 포인트**:
- ✅ **static 메서드**: 인스턴스 생성 불필요
- ✅ **명확한 에러 메시지**: 사용자 친화적
- ✅ **단계적 검증**: 형식 → 범위 순서로 검증
- ✅ **검증 성공 시 변환된 값 반환**

### 4. RacingController 클래스 (흐름 제어)

**핵심 책임**: Model과 View를 연결하고 게임 전체 흐름 제어
**설계 포인트**:
- ✅ **입력 재시도 로직**: `while(true)` + `try-catch`
- ✅ **불변 게임 상태 관리**: `game = game.playRound()`
- ✅ **비즈니스 로직 위임**: Model에 로직 위임
- ✅ **입출력 위임**: View에 입출력 위임

### 5. InputView & OutputView (View Layer)

**핵심 책임**: 사용자와의 상호작용 (입출력)
**설계 포인트**:
- ✅ **static 메서드**: 상태 없는 유틸리티 클래스
- ✅ **Console 래핑**: `@woowacourse/mission-utils` 의존성 격리
- ✅ **출력 형식만 관리**: 비즈니스 로직 없음
- ✅ **상수 활용**: 모든 메시지를 Constants에서 관리

### 6. Constants (상수 관리)

**핵심 책임**: 애플리케이션 전역 상수 관리
**설계 포인트**:
- ✅ **Object.freeze()**: 런타임 불변성 보장
- ✅ **의미 있는 이름**: 매직 넘버/문자열 제거
- ✅ **중앙 집중 관리**: 수정 시 한 곳만 변경
- ✅ **타입별 그룹화**: 설정, 에러, 입력, 출력 분리
