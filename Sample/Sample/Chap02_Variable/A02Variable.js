console.log('---------- let ----------');
// 1. 윈도우 영역을 오염시키지 않는다
// TDZ(Temporal Dead Zone)이라는 영역(선언과 초기화 사이)에 변수가 선언된다

// 2. 선언한 변수를 재 선언할 수 없다

// 3. let, const로 선언한 변수는 모든 { } 변수 참조 유효범위 (scope)를 갖는다

console.log('---------- const ----------');
/*
  상수.
  1, 2, 3은 let와 같다
  4. 초기화 이후 값 변경을 할 수 없다
*/

// 주의
// 상수는 반드시 선언과 동시에 초기화(값 대입)를 해야 한다

// object 객체
// 참조는 "변수명.keyName". 객체의 key가 존재하지 않으면 undefined가 출력

// 배열
// 참조는 "변수명[index]". 배열의 index가 존재하지 않으면 undefined가 출력

console.log('---------- typeof -----------');
/*
  기본형 변수의 타입 체크 => typeof
  string => 문자
  number => 숫자
  boolean => true / false
  undefined
  null
  symbol => 유일한 값
  bigint => 숫자

  위 이외는 모두 참조(리퍼런스)형 변수다
  변수의 값이 참조형이면 typeof는 object로 출력된다
  null은 typeof가 object로 출력되지만 기본으로 취급된다.

  자바스크립트는 값에 의해 타입이 결정된다
*/

/*
참조형은 함수 이외는 typeof로 타입을 체크할 수 없다
instanceof나 constructor를 이용 - 뒤에 chap05 A07Instanceof 참조
*/



console.log('---------- bigint -----------');
/*
안전한 정수 범위최대값: $2^{53} - 1$ (9,007,199,254,740,991)
최소값: $-(2^{53} - 1)$ (-9,007,199,254,740,991)
*/
