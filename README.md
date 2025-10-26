# javascript-racingcar-precourse

## 과제 요구사항
### 과제 요약
- 레이싱 게임
- 입력: 레이싱을 진행할 자동차들 이름(콤마로 구분), 이동 횟수
- 레이싱 전진 조건: 0에서 9 사이에서 무작위 값을 구한 후 무작위 값이 4 이상
- 출력: 차수별 진행 결과, 최종 우승자(복수 가능)
- 실행 결과 예시:
  ```
  경주할 자동차 이름을 입력하세요.(이름은 쉼표(,) 기준으로 구분)
  pobi,woni,jun
  시도할 횟수는 몇 회인가요?
  5

  실행 결과
  pobi : -
  woni :
  jun : -

  pobi : --
  woni : -
  jun : --

  pobi : ---
  woni : --
  jun : ---

  pobi : ----
  woni : ---
  jun : ----

  pobi : -----
  woni : ----
  jun : -----

  최종 우승자 : pobi, jun
  ```

### 구현해야 하는 기능
1. 자동차 이름, 횟수 입력 받기
2. 실행 횟수만큼, 각 자동차에 대해 경주 진행
3. 최종 우승자 출력

### 고민, 의문
- 가장 처음에 든 경기 방식은, while 실행횟수 동안, 각 자동차에 대해 for문으로 MissionUtils.Random.pickNumberInRange(0, 9)으로 결과값 받아 전진 여부를 판단하고, 한 텀이 끝날 때마다 그 결과를 출력하는것이었다.
  - 근데 이렇게 되면 연산 비용이 많이 들것같았다.
  - 만일 자동차 수가 4개라면 천의 자리 수에 대해 랜덤 함수를 돌리면, 경주별로 딱 한 번만 랜덤 함수를 돌릴 수 있을 것 같았다.
  - 가장 처음으로 등록한 자동차부터 가장 높은 자리수에, 자릿수에 해당하는 값이 4이상인지 아닌지 여부로 전진 여부를 매핑하면 되지 않을까?
    - ex. MissionUtils.Random.pickNumberInRange(0, 9999); -> 만일 결과가 1이면 0001이고, 어떤 자동차도 전진하지 못함.
  - 모든 자동차에 대해 랜덤값을 계산하는 방식과, 한번만 랜덤값을 계산하는 방식, 두 방식의 확률이 동일할까?
    - 동일하다.
- 경기 과정은 랜덤인데 테스팅은 어떻게 진행해야하지? 형식 비교만 해야하나?
  - 형식: 이름 5자 이하, 이름은 콤마로 구분, 차수별 실행 결과 표시, 최종 우승자 표시
  - 각 경기에서 한 칸 초과로 전진한 차량이 있는지
  - 사용자가 입력한 실행 횟수랑 전체 실행 횟수가 일치하는지

### 과제 구현 방향
1. car에대한 클래스 선언 -> name, score, number
2. current_term(초기값 1) == total_term(사용자가 입력한 값)이 될 때까지 경기 진행
3. 경기 진행
  - 자동차 갯수에 해당하는 자릿수만큼 pickNumberInRange 함수로 랜덤값 도출
  - 랜덤값의 각 자릿수와 number로 car를 매핑하여 car.score 증가 여부 결정
  - term 별로 car.score 출력
4. 경기가 끝나면, car.score를 비교하여 가장 높은 score를 가진 car 출력

### 예외 및 가정
- 자동차 이름이 ""일 수는 없다. -> ,뒤에 아무 값도 없이 끝나도 해당 값은 무시함.
- 자동차 이름이 동일할 수는 없다.
- 총 자동차 갯수가 1개일때는 경기를 진행하지 않고 에러를 반환한다.

### 테스팅

## 개인적인 목표
### 테스팅 작성 방식 -> 목표: 테스트 코드로 코드의 의도 파악이 가능한가?
### commit 메세지 작성 방식 체계화 -> 목표: 7규칙 따라하기, changelog의 소스 만든다는 느낌으로.
### 진행 로그 작성 자동화 -> 목표: commit 메세지를 참고하여 각 요구사항을 어떻게 구현했는지 명확히 파악 가능한가? 추후 다른 프로젝트에서도 사용 가능한가?

## 과제 소감
### 느낀점
사실 구현할 기능 범위가 매우 적어 한번에 다 구현하고, 이걸 어떻게 commit할지 고민을 시작했다.
어떻게 해야하는지는 알겠다만 너무나 귀찮았고, ai(claude, sonnet 4.5, 20251026)의 힘을 빌렸다. 
아래의 프롬프트를 기반으로 작성했고, 다음 과제에서 이 프롬프트를 활용 할 수 있을지 테스트할 예정이다. 

#### 기대 효과
- 기능별로 명확히 분리된 커밋 히스토리 생성
- 구현 → 테스트 순서로 체계적인 개발 프로세스 확립
- 각 커밋이 독립적이며 changelog로 활용 가능한 수준

#### 이미 구현된 코드 기반 단계별 commit message + test code 작성 프롬프트
```
다음 작업을 수행해줘:

1. 전체 코드 백업
   - 현재 구현된 전체 코드를 백업 파일로 저장
   - App.js를 초기 상태로 되돌리기

2. 기능 단위로 구현 및 커밋 가이드
   - README의 "구현해야 하는 기능" 순서대로 진행
   - 각 기능마다 다음 순서로 작업:
     a. 구현 코드 작성
     b. 사용자 확인 대기 (코드를 직접 커밋하지 말 것)
     c. 커밋 메시지 제안 (AngularJS 컨벤션 준수)
     d. 테스트 코드 작성
     e. 사용자 확인 대기
     f. 테스트 커밋 메시지 제안

3. 커밋 규칙
   - .cursorrules 파일의 Angular 컨벤션 준수
   - 형식: <type>(<scope>): <subject>
   - Body에 상세 내용 포함
   - 각 커밋은 독립적이고 논리적으로 분리

4. 테스트 작성 규칙
   - Jest 사용
   - 각 기능마다 상세한 단위 테스트 작성
   - 경계값, 예외 케이스, 독립성 검증 포함
   - 테스트 코드만으로 기능 의도 파악 가능하도록

5. 작업 진행 방식
   - 사용자가 "다음으로" 또는 명시적 지시 전까지 대기
   - 커밋은 사용자가 직접 수행
   - AI는 코드 작성 및 커밋 메시지 제안만 담당

6. 주의사항
   - 커밋 전에 코드를 변경하지 말 것
   - 사용자가 요청하지 않은 추가 작업 금지
   - Claude Code 마크를 커밋 메시지에 넣지 말 것
```
#### Changelog 생성 자동화
커밋 히스토리를 타입별로 분리하여 2개의 changelog 파일 생성:

**생성 명령어**
```bash
# Features changelog (feat 타입 커밋)
git log --grep="^feat" --format="## %s%n**Date:** %ad%n**Author:** %an%n%n%b%n---" --date=short --reverse > CHANGELOG_FEATURES.md

# Tests changelog (test 타입 커밋)
git log --grep="^test" --format="## %s%n**Date:** %ad%n**Author:** %an%n%n%b%n---" --date=short --reverse > CHANGELOG_TESTS.md
```

**생성된 파일**
- `CHANGELOG_FEATURES.md`: 기능 구현 히스토리
- `CHANGELOG_TESTS.md`: 테스트 작성 히스토리

**포함 정보**
- 커밋 제목 (type, scope, subject)
- 작성 날짜
- 작성자
- 커밋 메시지 본문 전체
- 
### 구현 과정에서의 학습과 고민

#### 1. reduce를 활용한 배열 생성 최적화
**문제 상황**
- createCars 구현 시 처음엔 `map + filter` 조합으로 Car 인스턴스 생성
- map으로 인스턴스 생성 후 undefined 값을 filter로 제거하는 2단계 과정

**해결**
- reduce를 사용하여 조건에 맞는 값만 accumulator에 push
- 빈 값은 아예 push하지 않아 한 번의 순회로 원하는 배열 생성 가능
- 코드가 더 간결하고 성능도 향상

**코드 예시**
```javascript
// Before: map + filter
const cars = carNames.split(',')
  .map((name, i) => {
    name = name.trim();
    if (!name) return undefined;
    return new Car(name, i);
  })
  .filter(car => car !== undefined);

// After: reduce
const cars = [...new Set(carNames.split(','))].reduce((acc, name, i) => {
  name = name.trim();
  if (!name) return acc;
  acc.push(new Car(name, i));
  return acc;
}, []);
```

#### 2. 숫자를 문자열로 변환하여 자릿수 접근
**문제 상황**
- moveCars 함수에서 randomRacingResult(여러 자릿수)와 각 자동차를 어떻게 매핑할지 고민
- 처음 시도: 10의 car.number 승으로 나누고 → 몫을 4와 비교 → 나머지를 다시 10의 car.number 승으로 나누는 재귀적 방법
- 너무 복잡하고 가독성이 떨어짐

**해결**
- randomRacingResult를 문자열로 변환
- 문자열을 배열처럼 인덱스로 접근 가능하다는 점 활용
- `randomRacingResult[car.number]`로 간단하게 각 자동차의 랜덤값 추출

**코드 예시**
```javascript
// 복잡한 수학 연산 대신 문자열 인덱싱
let randomRacingResult = MissionUtils.Random.pickNumberInRange(0, max_number).toString();
cars.forEach(car => {
  if (Number(randomRacingResult[car.number]) >= 4) car.score++;
})
```

#### 3. 출력 위치에 대한 설계 고민
**고민 포인트**
- 어떤 함수에서 Console.print를 사용할지 책임 분리 고민

**설계 결정**
- `run()` 함수: 입력, 실행 결과 시작, 최종 우승자 출력
  - 주석 역할을 대신하는 효과 (전체 흐름 파악 용이)
- `moveCars()` 함수: 각 라운드의 실행 결과 출력
  - 경기 진행의 메인 함수이므로 해당 함수 내에서 결과 출력
  - 단일 책임 원칙: 자동차 이동 + 이동 결과 표시

**결과**
- 코드의 흐름이 직관적으로 이해됨
- 각 함수의 책임이 명확히 분리됨
- 테스트 시 출력 검증이 용이함
