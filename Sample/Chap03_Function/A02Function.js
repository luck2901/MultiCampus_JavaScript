console.log('---------- 함수 표현식 -----------');
// 함수 표현식. 익명함수를 이용한다. 이름을 붙이면 기명함수라 한다.
const funcOne = function () {
  const x = 10;
  const y = 20;
  const result = x + y;
  console.log(`${x} + ${y} = ${result}`);
}
funcOne();
funcOne();
console.log('');

const funcTwo = function (x, y, str) {
  const result = x + y;
  console.log(`${str} ${x} + ${y} = ${result}`);
}
funcTwo(20, 30, '합: ');
funcTwo(1, 2, '더하기: ');
funcTwo();
console.log('');

const funcThree = function (x, y, str) {
  const result = x + y;
  console.log(`${str} ${x} + ${y} = ${result}`);

  return result;
}
let result = funcThree(20, 30, '합: ');
console.log(result * 2);

result = funcThree(1, 2, '더하기: ');
console.log(result / 2);
console.log('');

console.log(funcThree(100, 200, 'PLUS: '));
console.log('');


console.log('---------- 호이스팅 -----------');
// 변수이므로 undefined가 할당. 함수 형식으로 호출할 수 없음.
// funcFour();          // undefined()

// 메모리에 먼저 등록될때 funcFour의 변수의 값은 undefined로 초기화된 상태다
var funcFour = function () {
  console.log('function four');
}

// 표현식 방식은 반드시 선언 후 호출해서 사용해야 한다
funcFour();
console.log('');

console.log('---------- 함수의 이름이 겹치는 경우 -----------');
// var를 사용하지 않으면 함수명이 겹칠 수가 없다. 겹치면 에러 발생
// 재 선언 => const로 변경하면 재 선언 자체가 에러다
var funcFive = function () {
  console.log('function five 1');
}
funcFive();       // function five 1

var funcFive = function () {
  console.log('function five 2');
}
funcFive();       // function five 2
console.log('');


console.log('---------- 익명함수 -----------');
// 함수의 이름이 없는 경우 함수 내부의 name은 외부 변수 factoral를 참조
const factOne = function (x) {
  if (x === 1) return 1;
  else return x * factOne(x - 1);
};
console.log(factOne(10));
console.log(factOne);         // 문자열
console.dir(factOne);         // 함수 구조 
console.log('');


console.log('---------- 기명함수 -----------');
// 함수 내부에서 자신의 함수를 참조 할 목적으로 기술
// two라는 이름은 함수 내부에서만 참조 가능. 외부에서 참조 불가
const factTwo = function two(x) {
  if (x === 1) return 1;
  else return x * two(x - 1);
};
console.log(factTwo(10));
console.dir(factTwo);
console.log('');


console.log('---------- 생성자 함수 이용 -----------');
// 사용하지 않는다
// 마지막 문자열만 실행구문이고 이전은 모두 매개변수로 취급된다
const func = new Function('x', 'y', 'return x + y');
console.log(func(30, 40));

/*
왜 함수 표현식을 권장하는가?
함수 표현식(const)을 권장해야 하는 이유
1. 예측 가능한 코드: 호출하기 전에 반드시 먼저 정의해야 하므로 코드의 흐름이 위에서 아래로 정직하게 흐른다.
2. 안전성: const를 사용하면 실수로 같은 이름의 함수를 재정의하여 기존 로직을 덮어쓰는 사고를 원천 차단한다.
3. 유연성: 함수를 변수처럼 다룰 수 있어 콜백 함수(Callback)나 고차 함수(Higher-order Function) 구현에 필수.
*/