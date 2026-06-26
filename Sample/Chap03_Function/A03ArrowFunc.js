console.log('---------- Function ----------');
// 매개변수의 기본값 지정 가능
// 선언문 방식은 Arrow 함수로 변경 할 수 없다
function onSum(x, y) {
  return `${x} + ${y} = ${x + y}`;
}

console.log(onSum());
console.log(onSum(10, 20));
console.log('');

// 표현식 방식은 변경 가능
let onAdd = function (x, y) {
  console.log(`${x} + ${y} = ${x + y}`);
};
let onMin = function (x, y) {
  return `${x} - ${y} = ${x - y}`;
};

onAdd(10, 20);
console.log(onMin(10, 20));
console.log('');

console.log('---------- Arrow Function ----------');
/*
  ES2015
  함수 표현식 방식만 변경 가능
  function을 삭제하고 인수 뒤에 => 추가. () => {} 형태가 된다
*/
const one = (x, y) => {
  console.log(`${x} + ${y} = ${x + y}`);
};
const two = (x, y) => {
  return `${x} - ${y} = ${x - y}`;
};

one(20, 20);
console.log(two(20, 20));
console.log('');


console.log('---------- Arrow Function 단항구문 ----------');
/*
  함수 { } 내부에 구문이 1개만 존재하는 경우 { }과 return을 생략하고 한줄에 기술
  한 줄에 기술하는 경우 => 뒤가 값이면 return을 붙여서 값을 리턴
  명령문인 경우는 리턴하지 않고 실행. => { } 내부에 기술하는 경우는 반드시 return 붙여야 한다
*/
const three = (x, y) => console.log(`${x} + ${y} = ${x + y}`);
const four = (x, y) => `${x} - ${y} = ${x - y}`;
three(30, 20);
console.log(four(30, 20));
console.log('');


console.log('---------- Arrow Function () 생략 ----------');
/*
  매개변수가 1개인 경우는 소괄호를 생략할 수 있다.
  매개변수가 1게 이상인 경우는 소괄호 ()를 생략할 수 없다. 매개변수가 없는 경우도 소괄호를 생략할 수 없다
  매개변수의 기본값 설정이 가능하다. (일반 함수도 가능) => 소괄호 생략 불가

  ** => [ES2016] 자승 연산자. 전에는 Math.pow(2, 3) => 2 * 2 * 2 => 8
*/
const getDouble = x => 2 ** x;
console.log(getDouble(3));
console.log('');

console.log('---------- Arrow Function this ----------');
// Arrow 함수는 함수 자체에 참조하는 this가 없음. 화살표 함수는 자신이 선언된 시점의 상위 스코프를 따른다.
// 화살표 함수의 this는 선언될 때 정해지며, 절대로 변하지 않는다(Lexical this).

const user = {
  name: 'Adam',
  age: 20,
  show() {
    console.log(`${this.name} / ${this.age}`);
  },
  // Arrow 함수는 this가 존재하지 않음
  // 따라서 this는 부모 객체(자신을 포함한 객체 user)의 this를 물려받아 사용한다

  // 객체의 method는 Arrow 함수를 사용하지 않는다
}


// this는 동적으로 변경된다
// 객체에서는 호출한 메서드 . 앞의 객체(user)가 this다
user.show();


// Arrow 함수는 arguments, prototype 객체가 존재하지 않는다
// Arrow 함수는 생성자 함수로 사용할 수 없다
// const user = new five();   // Error
// console.dir(five);
console.log('');

console.log('---------- Arrow Function 예제 ----------');
const arr = [10, 11, 100];

let total = 0;
arr.forEach(item => total += item)
console.log(total);
