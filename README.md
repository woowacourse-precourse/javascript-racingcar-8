# javascript-racingcar-precourse
# 자동차 경주
### 과제 진행 요구 사항

- [X] 저장소 포크 및 클론
- [X] README.md에 기능 목록 정리

### 기능 요구 사항 (스스로 판단할 내용 추가)

- [X] 주어진 횟수 동안 n대의 자동차는 전진 또는 정지 가능하다.
- [X] 각 자동차에 이름 부여 가능, 전진하는 자동차 출력시, 이름도 출력
- [X] 자동차 이름은 쉼표를 기준으로 구분, 이름은 5자 이하
- [X] 사용자는 몇 번의 이동(턴)을 할 것인지 입력 가능
- [X] 전진 조건은 0에서 9사이의 무직위 값이 4이상이어야 성립
- [X] 자동차 경주 게임 완료후 우승자를 알려줌, 한명 이상일 수 있다(쉼표로 구분)
- [X] 사용자가 잘못된 값을 입력할 경우, 에러 메시지 출력후 종료
- [X] 모든 사용자의 점수가 0점일 경우에 대한 판단

### 테스트 요구 사항
- [X] initPlayers
- [X] checkPlayerInputValid
- [X] parseInputToPlayers
- [ ] initTurns
- [ ] checkTurnsInputValid
- [ ] movePlayer
- [ ] playTurn
- [ ] printTurn
- [ ] getGameResult
- [ ] printGameResult

### 프로그래밍 요구 사항

- [X] indent depth를 3이 넘지않도록 한다. 2까지만 허용
- [X] 3항 연산자를 쓰지 않는다.
- [X] 함수를 최소한의 일만 하도록 작게 만들어라.
- [ ] Jest를 이용하여 정리한 기능 목록이 정상적으로 작동하는지 테스트 코드로 확인한다.