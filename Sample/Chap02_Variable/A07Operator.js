console.log('---------- Logical Operator ----------');
const x = 10;
const y = 5;
const z = 5;
let result;

// And => &&
result = x > y && x > z;
console.log(`(x > y) && (x > z) => `, result);
console.log('');

// or => ||
result = x > y || x > z;
console.log('(x > y) || (x > z) => ' + result);
console.log('');

// not => !
result = !(x > y);
console.log('!(x > y) => ' + result);
console.log('');


console.log('---------- ||를 연산자로 사용 ----------');
/*
  연산자로 사용.
  JavaScript에서는 변수의 값이 아래와 같은 값을 가지고 있으면 모두 false로 취급한다
  '', 0, -0, undefined, null, NaN, false는 비교시에 모두 false로 취급된다
  '', 0, -0, undefined, null, NaN, false 이외 어떠한 값이라도 대입되어 있으면 모두 true 취급
*/
let age = 0;

// age에 값이 있니?
if (age) {
  console.log('T');
} else {
  console.log('F');
}

console.log(addEventListener);      // Explorer에는 없는 객체
// 지원하니?
if (addEventListener) {
  // Netscape
  console.log('Netscape');
} else {
  // Explorer
  console.log('Explorer');
}

// 연산자로 사용하는 경우. 
// age의 값이 있으면(true) age의 값을 result에 대입 => result = age; 형태로 실행
// age의 값이 없으면(false) || 의 뒤를 실행. => result = 0; 형태로 실행
age = 0;      // '', 0, -0, undefined, null, NaN, false => false 취급
result = age || 100;
console.log(result);
console.log('');

// 함수는 매개변수를 체크하지 않는다. 함수 내부에서만 에러가 나지 않도록 구현하면 된다
// 자바스크립트에서는 연산의 결과가 숫자가 아니면 에러가 아닌 NaN를 출력
function onAdd(x, y) {
  x = x || 0;
  y = y || 0;
  console.log(x + y);
}
onAdd();        // || 처리를 안한 경우 => undefined + undefined => NaN
onAdd(10, 20);
console.log('');

console.log('---------- Nullish Coalescing Operator [ES2020] ----------');
// "null 병합 연산자"라 한다
// || 연산자와 비슷. => '', 0, NaN, undefined, null, false
// ?? 앞의 값이 null, undefined인 경우만 ?? 뒤의 값을 반환
let num = undefined;

result = 0 ?? 200;
console.log(result);    // 0

result = num ?? 200;
console.log(result);    // 200
console.log('');

function onMin(x, y) {
  x = x ?? 1;
  y = y ?? 1;
  console.log(x - y);
}
onMin();
onMin(0, 0);
onMin(10, 20);
console.log('');

// 함수의 매개변수에 초기값 할당이 가능
function onMulti(x = 0, y = 0) {
  console.log(x * y);
}
onMulti();
onMulti(0, 0);
onMulti(10, 20);
console.log('');

console.log('------------ &&를 연산자로 사용 -------------')
/*
  false의 의미는 변수의 값이 '', 0, -0, undefined, null, NaN, false 라는 의미
  result = false && value;   => result = false; 즉 && 이후가 없는 것처럼 동작
  result = true && value;    => result = value; 즉 && 앞이 없는 것처럼 동작
  
  &&는 &&의 앞에 변수의 값이 있으면 뒤를 실행할 필요가 있는 경우
  react 앞의 age 값이 있는 경우만 <div> 태그 생성. 값 없으면 삭제
*/
const user = { name: 'A', age: 10 };
console.log(user.name && user.age);

// react에서 DOM을 동적으로 show, hide 하는 경우
// React에서는 boolean, undefined, null 값은 화면에 출력되지 않는다
const check = false;
console.log(check && `<div>Good Morning</div>`);
document.getElementById('app').innerHTML = check && `<div>Good Morning</div>`;
console.log('');


console.log('------------ 어떤 값을 선택할까? -------------');
const input = 0;

// 1. 기본값 할당. 앞의 값이 '', 0, -0, undefined, null, NaN, false의 경우
console.log(`|| 연산자: ${input || 100}`);
// 2. 널리쉬. 앞의 값이 undefined, null의 경우
console.log(`?? 연산자: ${input ?? 100}`);
// 3. 앞의 값이 true인 경우만 뒤를 실행
console.log(`&& 연산자: ${input && 100}`);
