'use strict'
// use strict 보다는 esLint라는 라이브러리를 이용하자
console.log('---------- use strict -----------');
// 1. var, const, let 없이 변수 정의는 에러
// A = 10;        // 전역에 설정됨 - strict mode에서는 에러

function func() {
  // A = 10;       // 전역변수가 된다 - strict mode에서는 에러
}
func()


// 2. 기본형 변수를 delete로 삭제
var two = 100;
// delete two;          // strict mode에서는 에러
console.log(two);


// 3. 함수에서 동일한 매개변수 이름을 두번 이상 정의
// function three(x, y, z, x) {     // strict mode에서는 에러
function three(x, y, z) {
  return x;
}
console.log(three(1, 2, 3, 4));

// 4. 중첩 함수의 this는 window지만 strict mode에서는 undefined
function outer() {
  function inner() {
    console.log(this);    // strict mode에서는 undefined
  }
  inner();
}
outer();


// 5. 함수 내부에서만 적용도 가능하다
function five() {
  'use strict';

  // 이 내부에서만 strict mode가 동작한다
}

// class는 무조건 strict mode로 동작한다.

