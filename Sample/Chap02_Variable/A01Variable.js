// 'use strict'
/*
  변수는 식별자라고도 한다.
  변수 명명 규칙
  1. 변수 이름은 문자, 숫자, $, _만 사용 가능하다
  2. 시작은 알파벳과 특수문자 _, $로 시작되어야 한다
  3. 대, 소문자를 구분한다
  4. 예약어는 사용 할 수 없다

  변수는 꼭 필요한 경우만 제한적으로 사용
  변수의 유효범위(스코프)는 최대한 좁게 만들어 변수의 부작용을 억제
  전역 변수는 최대한 사용하지 않도록 한다
  변수보다는 상수를 사용해 값의 변경을 억제
  변수의 이름은 변수의 목적이나 의미를 파악할 수 있도록 네이밍
*/

// var var = 10;      // var은 예약어

console.log('---------- Global 변수. { }내부에서 선언되지 않은 변수 ------------');
// 1. var 변수는 global에 선언된다. 이때 선언된 변수, 함수가 있으면 덮어씀
// 즉 global(window) 영역을 오염시킨다
var A1 = 'Hello';
console.log(window.A1);
console.log(A1);          // window는 생략해서 사용 가능

var alert = 10;
console.log(alert);

// 경고창
// window.alert('Good Afternoon!!!');     // 위의 var alert = 10; 구문으로 변수로 변경됨 (에러)
console.log(window);
console.log('');

// 2. 선언한 변수를 재 선언해도 에러 아니다
var A2 = 100;
console.log(`A2: ${A2}`);     // A2: 100

var A2 = 'World';
console.log(`A2: ${A2}`);     // A2: World
console.log('');

console.log('----- 사용할때 주의 - A00CusteomLib를 덮어씀 -----')
console.log(`A3: ${A3}`);     // A3: A03 var 변수
show();                       // show 함수
console.log('');

// 덮어씀
var A3 = 'Local A3';          // 라이브러리 값 덮어씀. 더 이상 라이브러리의 값은 참조 불가
console.log(`A3: ${A3}`);     // A3: Local A3

var show = 'Good!!!';
// show();                    // 라이브러리 값 덮어씀. 이제는 함수가 아닌 변수다
console.log(`show: ${show}`); // show: Good!!!
console.log('');


// 3. 함수 이외의 { } scope(참조 범위)를 갖지 않는다
// 즉 if, for, while, switch 구문의 { }는 아무런(지역변수) 의미가 없다
var A4 = 'OUTER';
if (true) {
  var A4 = 'IF INNER';
  console.log(`A4: ${A4}`);     // 'IF INNER' => IF구문 밖의 A4를 재 정의한 것과 동일하게 동작함
}
console.log(`A4: ${A4}`);       // 'IF INNER'

for (var i = 0; i < 3; i++) { }
console.log(`i: ${i}`);
console.log('');


console.log('---------- 4. hosting -----------');
/*
  자바스크립트는 파일을 실행하지 전에 var로 선언된 변수와 선언문 형식으로 정의된 함수를
  먼저 메모리에 등록하는 작업부터 한다(끌어올림 - 호이스팅)
  이때 var 변수는 undefined로 초기화
  함수는 완벽히 구현된 값으로 초기화된다 (추후 설명)
*/
// 선언되기 전에 먼저 호출해도 에러는 아니다 => undefined
console.log(`age: ${age}`);

var age = 30;
console.log(`age: ${age}`);
console.log('');


console.log('---------- no var -----------');
// var을 생략하면 무조건 Global  영역에 선언된다. strict mode에서는 에러
A5 = 'var 없이 선언 A5';
console.log(`A5: ${A5}`);

// 함수의 { } 는 지역변수를 갖는다
function onMin() {
  var A6 = '지역변수';
  A7 = '함수 내부의 A7';
}
onMin();

console.log(window);
