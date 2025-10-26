# javascript-racingcar-precourse

## **자동차 경주** (Racingcar)

> 우아한테크코스 8기
2주차 과제
> 

</br>

### 🍥 기능 요구 사항

---

각 세부 기능은 TDD의 Red-Green-Refactor 사이클을 따릅니다.

기능별 단위 테스트 코드 작성 및 실제 코드 작성을 커밋 단위로 관리합니다.

1. **입출력 처리 (Input Handling)**
    - 입출력 처리에 대한 테스트를 구현한다.
    - `Console.readLineAsync()`를 통해 사용자 입력을 비동기적으로 받는다.
    - 입력 요청 메시지 및 에러 메세지를 핸들링할 수 있는 `InputView`, `OutputView`의 기본 구조를 구현한다.
2. **자동차 도메인 모델 구현 (Car)**
    - Car 처리에 대한 테스트를 구현한다.
    - name, position 상태를 가지는 `Car` 클래스를 생성한다.
    - 무작위 값을 받아, 4 이상인 경우 position을 1 증가 시키는 기능을 구현한다.
3. **입력 검증 (Input Validation)**
    - 입력 검증 로직에 대한 테스트를 구현한다.
    - 자동차 입력값에 대한 검증 로직을 구현한다
        - 입력값이 null 또는 undefined인 경우 “[ERROR] 잘못된 입력입니다.”를 출력한다.
        - 입력 문자열 내에 , 이외의 특수 문자가 포함된 경우 “[ERROR] 잘못된 입력입니다.”를 출력한다.
        - 하나의 자동차 이름이 5자 초과인 경우 “[ERROR] 자동차 이름 길이 조정이 필요합니다.”를 출력한다.
    - 시도 횟수 입력값에 대한 검증 로직을 구현한다
        - 시도할 횟수 입력에 음수가 포함된 경우 “[ERROR] 음수는 허용되지 않습니다.”를 출력한다.
        - 시도할 횟수 입력에 숫자가 아닌 문자가 포함된 경우 “[ERROR] 숫자로 입력해야 합니다.”를 출력한다.
4. **게임 로직 구현 (RacingGame)**
    - 게임 로직에 대한 테스트를 구현한다.
    - N대의 자동차를 관리하는 기능을 구현한다.
    - 단일 라운드를 실행하는 기능을 구현한다.
    - 라운드별 실행 결과를 반환하는 기능을 구현한다.
    - 최종 우승자 판별하는 기능을 구현한다.
5. **결과 출력 및 기능 통합 (Output)**
    - 자동차 이름 입력 기능을 구현한다.
    - 시도 횟수 입력 기능을 구현한다.
    - 라운드를 반복할 수 있는 게임 루프 기능을 구현한다.
    - 라운드별 실행 결과를 출력한다.
    - 시도 횟수가 모두 종료되면 최종 우승자를 출력한다.
    - 전체 애플리케이션의 에러 처리를 적절히 연동한다.

### 🍥 커밋 컨벤션

---

**AngularJS Commit Message Convention**을 따릅니다.

기능 구현 단위와 Commit 단위는 일치해야 하며,
README 문서 작성, 리팩터링, test 결과 반영 등 추가적인 Commit이 이루어질 수 있습니다.

| **타입** | **의미** |
| --- | --- |
| feat | 새로운 기능 추가 |
| fix | 버그 수정 |
| refactor | 코드 리팩토링 |
| test | 테스트 코드 추가/수정 |
| style | 코드 포맷 변경 |
| docs | 문서 수정 |

```c
feat: onUrlChange event

Added new event :
- forward popstate event if available
- forward hashchange event if popstate not available
- do polling when neither popstate nor hashchange available
```

### 🍥 회고

---