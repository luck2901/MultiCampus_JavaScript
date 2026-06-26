console.log('---------- 함수 선언문 ----------');
// 수학의 함수는 입력(input)을 받아 출력(output)을 내보내는 일련의 고정을 정의한 것
/*
function 함수명([매개변수, ...]) {
  함수명이 호출되면 실행될 명령들...
  함수명이 호출되면 실행될 명령들...
}
*/

// 재 사용할 명령들을 하나의 이름으로 묶어놓은 형태. 함수의 이름도 변수다
function sayHello() {
  console.log('Hello World!!');
  console.log('Hello World!!');
  console.log('Hello World!!');
}
console.log(sayHello);    // 문자열로 출력된다. 함수리터럴

// 함수값을 가지고 있는 변수를 함수로써 실행 => 변수명()
sayHello();

console.log('---------- 일반 함수 ----------');
function funcOne() {
  const x = 10;
  const y = 20;
  const result = x + y;
  console.log(`${x} + ${y} = ${result}`);
}
funcOne();
funcOne();
console.log('');

console.log('---------- 매개변수가 있는 함수. ----------');
// 함수 내부에서 사용할 값을 외부(호출하는 곳)에서 전달
// 매개변수를 체크하지 않는다. 함수 내부에서 에러가 발생하지 않도록 구현해야 한다
function funcTwo(x, y, str) {
  const result = x + y;
  console.log(`${str} ${x} + ${y} = ${result}`);
}
funcTwo(20, 30, '합: ');
funcTwo(1, 2, '더하기: ');
funcTwo();
console.log('');

console.log('---------- 반환값이 있는 함수. ----------');
function funcThree(x, y, str) {
  const result = x + y;
  console.log(`${str} ${x} + ${y} = ${result}`);

  // 함수가 1차 처리 작업을 한 후 그 결과값을 호출한 곳으로 반환
  return result;
}
let result = funcThree(20, 30, '합: ');
console.log(result * 2);

result = funcThree(1, 2, '더하기: ');
console.log(result / 2);
console.log('');

console.log(funcThree(100, 200, 'PLUS: '));
console.log('');

console.log('---------- undefined 확인. ----------');
function funcFour(x, y) {
  const result = x - y;
  console.log(result);

  // 자바스크립트의 모든 함수는 return 구문이 없으면 아래가 생략된 형태다
  return undefined;
}
result = funcFour(10, 20);
console.log(result);


console.log('---------- 호이스팅 ----------');
/*
  var로 선언한 변수는 파일을 스캔 => 메모리에 등록하는 작업 후 첫줄부터 실행
  선언문 방식의 함수도 파일을 스캔 => 메모리에 등록 작업 후 첫줄부터 실행
  var 변수는 변수만 정의하고 값은 undefined로 초기화
  선언문 방식의 함수는 완성된 상태로 메모리에 올라간다
*/

funcFive();

function funcFive() {
  console.log('function five');
}

funcFive();
console.log('');

console.log('---------- 함수의 이름이 겹치는 경우 ----------');

// 선언문 방식은 선언한 함수명을 재 선언해도 에러가 아님
// 선언된 함수가 있으면 호이스팅 과정에서 값을 덮어쓴다
function five() {
  console.log('five 01');
}

function five() {
  console.log('five 02');
}

five();


console.log('---------- 매개변수 기본값 - ES2015 ----------');
// 매개변수의 기본값을 할당할 수 있다
function six(x = 0, y = 0) {
  const result = x + y;
  console.log(`${x} + ${y} = ${result}`);
}

// 자바스트립트에서는 함수의 매개변수를 체크하지 않는다
// 작성한 함수 내부에서 에러가 발생하지 않도록만 구현하면 된다
six(100, 200);
six(100);
six();
six(1, 2, 3, 4, 5);   // 남는 매개변수는 무시됨 (arguments로 참조 가능)
console.log('');

sayHello();
