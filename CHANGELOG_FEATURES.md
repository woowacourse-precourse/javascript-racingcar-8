# Features Changelog

자동차 경주 게임의 기능 구현 히스토리입니다.

---

## feat: setup project
**Date:** 2024-10-22
**Author:** woowabrie

초기 프로젝트 설정

---

## feat(setup): setup project
**Date:** 2025-10-26
**Author:** seungyeah

프로젝트 초기 설정 및 README 작성

---

## feat(car): Car 클래스 구현
**Date:** 2025-10-26
**Author:** seungyeah

자동차 경주 게임을 위한 Car 클래스를 구현함.
- name: 자동차 이름
- number: 자동차 번호 (랜덤값 매핑용)
- score: 전진 횟수 (초기값 0)

---

## feat(input): 자동차 이름과 횟수 입력 기능 구현
**Date:** 2025-10-26
**Author:** seungyeah

사용자로부터 자동차 이름과 시도 횟수를 입력받는 기능 구현.
- 자동차 이름 입력 (쉼표로 구분)
- 시도 횟수 입력
- createCars 메서드로 Car 배열 생성
- 이름 중복 제거 (Set 사용)
- 이름 앞뒤 공백 제거 (trim)
- 빈 이름 무시
- 예외 처리: 입력값 없음, 이름 5자 초과, 자동차 1대 이하

---

## feat(racing): 경주 진행 기능 구현
**Date:** 2025-10-26
**Author:** seungyeah

자동차들이 랜덤값에 따라 전진하는 경주 기능 구현.
- racing 메서드: 지정된 횟수만큼 경주 반복
- moveCars 메서드: 랜덤값 생성 후 각 자동차 전진 여부 판단
- 랜덤값 4 이상이면 전진, 4 미만이면 정지
- 각 라운드 종료 후 진행 상황 출력
- 자동차 대수에 맞춰 자릿수 생성 (최적화)

---

## feat(winner): 우승자 판정 기능 구현
**Date:** 2025-10-26
**Author:** seungyeah

경주 종료 후 최종 우승자를 판정하고 출력하는 기능 구현.
- findWinner 메서드: 가장 높은 점수를 가진 자동차 찾기
- 동점자 처리: 최고 점수가 동일한 모든 자동차를 우승자로 선정
- 우승자 이름을 쉼표와 공백으로 구분하여 반환
- 경주 종료 후 '최종 우승자 : ' 형식으로 출력

---
