console.log('---------- Primary Type And Reference Type -----------');
let numA = 100;
const numB = numA;

// 비교
console.log(numA == numB, numA === numB);   // true true

numA = 200;
console.log(numA == numB, numA === numB);   // false false
console.log('');

// objA는 객체. name, age 속성이 생성되어 있는 위치의 주소값이 저장되는 변수다.
const objA = {
  name: 'NolBu',
  age: 30,
};

const objB = objA;        // 원본 속성이 있는 위치(주소값)이 복사된다
console.log(objA == objB, objA === objB);   // true, true => 객체다. 동일한 주소값을 가지고 있다

objA.name = 'HungBu';     // 속성의 값이 변경. objA의 주소값은 변경되지 않음
console.log(objA == objB, objA === objB);   // true true
console.log(objA.name === objB.name);       // true true
console.log('');

// 값이 같은 새로운 객체
const objC = {
  name: 'HungBu',
  age: 30,
};

console.log(objA === objC);             // false => 주소값 비교
console.log('name비교=> ', objA.name === objC.name);   // true => 실질적인 값 비교
console.log('');

// 함수에 의한 값 변경
const num = 100;
const obj = {
  name: 'NolBu',
  age: 30,
};

const compare = (x, y) => {
  x = 200;            // 함수 내부의 x의 값만 변경
  y.name = 'Adam';    // y는 obj가 어디 존재하는지 나타내는 주소값. 따라서 obj의 name이 변경됨
};

console.log('---------- 함수 호출 이전 ----------');
console.log(num);
console.log(obj);

compare(num, obj);

console.log('---------- 함수 호출 이후 ----------');
console.log(num);
console.log(obj);
