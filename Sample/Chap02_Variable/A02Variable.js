console.log('---------- let [ES2015] ----------');
// 1. 윈도우 영역을 오염시키지 않는다
// TDZ(Temporal Dead Zone)이라는 영역(선언과 초기화 사이)에 변수가 선언된다
// var 대신 let 키워드를 사용
let A1 = 'Hello';
console.log(`A1: ${A1}`);

let alert = 'Good Morning';
console.log(`alert: ${alert}`);     // 'Good Morning'

// alert 창을 활성화
// alert('Hello World!!');          // TDZ의 위에 선언한 alert 변수를 먼저 참조 (함수가 아님 => 에러)

// 정상 실행됨. 귀찮아서 잠시 주석처리함 
// window.alert('Hello World!!');      // 변수가 중복되는 경우를 대비 항상 어디의 무슨 기능을 직접 참조
console.log('');

// 2. 선언한 변수를 재 선언할 수 없다
let A2 = 'A2';
// var A2 = 'Error';
// let A2 = 'Error';
// const A2 = 'Error';

// 라이브러리 A00CustomLib.js에 선언된 var A3 변수를 재 선언
// var A3 = 'OK';         // 정상 실행됨
// let A3 = 'Error';      // Error

console.log(`A2: ${A2}`);
console.log(`A3: ${A3}`);
console.log('');


// 3. let, const로 선언한 변수는 모든 { } 변수 참조 유효범위 (scope)를 갖는다
let A4 = 'Global';
if (true) {
  let A4 = 'IF A4';                 // 지역변수 즉 } 를 만나면 메모리에서 삭제된다 => 가비지 컬렉션
  console.log(`IF A4: ${A4}`);      // 'IF A4'
}
console.log(`A4: ${A4}`);

for (let i = 0; i < 3; i++) { }
// console.log(`i: ${i}`);          // Error. i는 for의 지역변수다.
console.log('');

// 4. 호이스팅은 발생한다. 다만 선언 전에는 참조 불가
// console.log(`A5: ${A5}`);        // 선언전에는 참조할 수 없다

let A5 = 'A5';
console.log(`A5: ${A5}`);

A5 = 100;
console.log(`A5: ${A5}`);
console.log('');

console.log(window);
console.log('');

console.log('---------- const ----------');
/*
  상수.
  1, 2, 3, 4은 let와 같다
  5. 초기화 이후 값 변경을 할 수 없다
*/
const MY_PI = 3.14159;
console.log(MY_PI);

// MY_PI = 100;             // 값 변경은 안된다. 값변경 변수 => let, 값 고정 => const


// 주의
// 상수는 반드시 선언과 동시에 초기화(값 대입)를 해야 한다
// const A6;            // 값 변경이 안되는데 값이 없음 => 뭐하러 정의하니 => 에러
// A6 = 100;            // 값 변경이 안됨
const A6 = 'ABC';
console.log(A6);
console.log('');

// object 객체
// 참조는 "변수명.keyName". 객체의 key가 존재하지 않으면 undefined가 출력
const user = { name: 'Adam', age: 20 };
console.log(user.name, user.age);

user.name = 'Eve';        // OK. 객체의 속성까지 lock이 걸리지는 않는다 (변수만 lock)
console.log(user.name, user.age);

// user = 300;            // 변수 자체의 값은 변경 불가

// 배열
// 참조는 "변수명[index]". 배열의 index가 존재하지 않으면 undefined가 출력
const arr = [10, 11];
console.log(arr[0], arr[1]);

arr[1] = 2000;
console.log(arr[0], arr[1]);

// arr = 2000;            // Error
console.log('');


console.log('---------- typeof -----------');
/*
  기본형 변수의 타입 체크 => typeof
  string => 문자
  number => 숫자
  boolean => true / false
  undefined
  null
  symbol => 유일한 값 [ES2015]
  bigint => 숫자      [ES2015]

  위 이외는 모두 참조(리퍼런스)형 변수다
  변수의 값이 참조형이면 typeof는 object로 출력된다
  null은 typeof가 object로 출력되지만 기본으로 취급된다.

  자바스크립트는 값에 의해 타입이 결정된다
*/
const str = 'Adam';
const num = 10;
const float = 10.25;
const check = true;         // true, false
const unType = undefined;
let unType1;                // 초기화를 하지 않으면 기본값이 undefined
const nullType = null;

const symbolKey = Symbol(); // 중복되지 않는 임의의 값을 대입해 준다 (무슨 값인지는 모름)
const big = 10n;            // -9천조 ~ 9천조 이상의 값을 취급해야 할때 이용

// 자바스크립트는 동적타입 언어다. 값에 따라 타입이 변경된다.
console.log(typeof str);          // 'string'
console.log(typeof num);          // 'number'
console.log(typeof float);        // 'number' => 정수, 실수 구분이 없음
console.log(typeof check);        // 'boolean'
console.log(typeof unType);       // 'undefined'
console.log(typeof unType1);      // 'undefined'
console.log(typeof nullType);     // 'object'
console.log(typeof symbolKey);    // 'symbol'
console.log(typeof big);          // 'bigint'
console.log('');

unType1 = 100;
console.log(typeof unType1);      // 'number'

unType1 = window.prompt(`숫자 값을 입력해주세요`);
// console.log(unType1 + 1, typeof unType1);

if (typeof unType1 !== undefined && typeof unType1 !== 'number') {
  const result = Number(unType1) + 1;     // 형변환
  console.log(result);
}
console.log('');

/*
참조형은 함수 이외는 typeof로 타입을 체크할 수 없다
instanceof나 constructor를 이용 - 뒤에 chap05 A07Instanceof 참조
*/
const today = new Date();
console.log(today);

function onAdd() { };

console.log(typeof arr);      // object
console.log(typeof user);     // object
console.log(typeof today);    // object
console.log(typeof onAdd);    // function
console.log('');

console.log('---------- null 주의 -----------');
// null은 기본형이지만 typeof가 object로 표시된다 - null 체크는 typeof로 안함
if (nullType === null) {
  console.log('null 타입입니다');
}
console.log('');


console.log('---------- bigint -----------');
/*
안전한 정수 범위최대값: $2^{53} - 1$ (9,007,199,254,740,991)
최소값: $-(2^{53} - 1)$ (-9,007,199,254,740,991)
*/
const safeValue = Number.MAX_SAFE_INTEGER;
console.log(safeValue);

console.log(safeValue + 1);
console.log(safeValue + 2);
console.log(safeValue + 1 === safeValue + 2);

// bigint는 bigint끼리 연산
// const result = 2 + 10n;          // 일반 number + bigint => 에러
let result = 2n + 10n;
console.log(result);

result = 9007199254740991n + 2n;
console.log(result);
