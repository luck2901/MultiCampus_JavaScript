console.log('---------- Logical Operator ----------');
const x = 10;
const y = 5;
const z = 5;
let result;

result = x > y && x > z;
console.log(`(x > y) && (x > z) => `, result);
console.log('');

// or
result = x > y || x > z;
console.log('(x > y) || (x > z) => ' + result);
console.log('');

// not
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
let age;



// 함수는 매개변수를 체크하지 않는다. 함수 내부에서만 에러가 나지 않도록 구현하면 된다
// 자바스크립트에서는 연산의 결과가 숫자가 아니면 에러가 아닌 NaN를 출력


console.log('---------- Nullish Coalescing Operator [ES2020] ----------');
// "null 병합 연산자"라 한다
// || 연산자와 비슷. => '', 0, NaN, undefined, null, false
// ?? 앞의 값이 null, undefined인 경우만 ?? 뒤의 값을 반환
let num = undefined;


console.log('------------ &&를 연산자로 사용 -------------')
/*
  false의 의미는 변수의 값이 '', 0, -0, undefined, null, NaN, false 라는 의미
  result = false && value;   => result = false; 즉 && 이후가 없는 것처럼 동작
  result = true && value;    => result = value; 즉 && 앞이 없는 것처럼 동작
  
  &&는 &&의 앞에 변수의 값이 있으면 뒤를 실행할 필요가 있는 경우
  react 앞의 age 값이 있는 경우만 <div> 태그 생성. 값 없으면 삭제
*/
const user = { name: 'A', age: 10 };


// react에서 DOM을 동적으로 show, hide 하는 경우
// React에서는 boolean, undefined, null 값은 화면에 출력되지 않는다
const check = true;
console.log('');


console.log('------------ 어떤 값을 선택할까? -------------');
const input = 0;

console.log(`|| 연산자: ${input || 100}`);
console.log(`?? 연산자: ${input ?? 100}`);
console.log(`&& 연산자: ${input && 100}`);
