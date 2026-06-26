console.log('---------- Object assign ----------');
let objA = {
  name: 'NolBu',
  age: 30,
};

let objB = {
  address: 'Seoul',
  age: 100,
};

let result = Object.assign({}, objA);   // 얕은 복사 (요소값 하나 하나를 개별 복사)
console.log(result);
console.log(objA === result);           // false

// 같은 속성은 뒤에 오는 객체의 값으로 덮어씀 (수정)
result = Object.assign({}, objA, objB);
console.log(result);

// 기존 객체에 추가
result = Object.assign({ id: 1 }, objA, objB);
console.log(result);

result = Object.assign(objA, objB);
console.log(result);
console.log(objA);
console.log(objA === result);     // true
console.log('');

console.log('---------- spread Object - ES2018 ----------');
objA = {
  name: 'NolBu',
  age: 30,
};

objB = {
  address: 'Seoul',
  age: 100,
};

console.log('---------- 얕은 복사 ----------');
// result = ...objA;        // result = name: 'NolBu', age: 30;
result = { ...objA };       // result = { name: 'NolBu', age: 30 }
console.log(result);
console.log(result === objA);   // false

result = { ...objA, ...objB };
console.log(result);
console.log(objA);      // 앞의 objA 객체를 수정하지 않는다

result = { id: 1, ...objA, ...objB, gender: 'child' };
console.log(result);
console.log(objA);


const objD = {
  name: 'NolBu',
  age: 30,
  arr: [10, 11],
  info: {
    address: 'Seoul',
    tel: '010-2222-2222'
  }
};
result = { ...objD }
console.log(objD === result);           // false
console.log(objD.arr === result.arr);   // true

result.name = 'Eve';
result.info.address = 'Busan';
console.log(result.name, result.info.address);
console.log(objD.name, objD.info.address);
console.log('');

console.log('---------- 깊은 복사 ----------');
result = {
  ...objD,
  info: {
    ...objD.info
  },
  arr: [...objD.arr]
}
console.log(objD.info === result.info);   // false

result.info.address = '광주';
console.log(result.info.address, objD.info.address);
console.log('');


console.log('---------- 깊은 복사 - structuredClone [ES2021] ----------');
result = structuredClone(objD)
console.log(result);

result.info.address = '광주';
console.log(result.info.address, objD.info.address);
console.log('');


console.log('---------- spread Array - ES2015 ----------');
const arrA = [10, 11, 100];
const arrB = [20, 11, 200];

// result = ...arrA;            // result = 10, 11, 100;
result = [...arrA];             // result = [ 10, 11, 100 ];
console.log(result === arrA);   // false

// key가 없으므로 중복된 값도 계속 나열된 형태가 된다.
result = [...arrA, ...arrB];
console.log(result);

result = [1, ...arrA, ...arrB, 300];
console.log(result);

result = [1, ...arrA, ...arrB, ...['A', 'B']];
console.log(result);

/*
Spread 연산자가 Object.assign보다 권장되는 이유를 다음과 같다.
  1. 가독성: {...a, ...b}가 Object.assign({}, a, b)보다 훨씬 직관적.
  2. 불변성(Immutability) 유지: 원본 객체를 수정하지 않고 새로운 객체를 생성하는 패턴(React, Redux 등에서 필수)에 최적화되어 있다.
  3. 순서 제어: { name: 'New', ...objA }와 { ...objA, name: 'New' }의 차이를 통해 덮어쓰기 순서를 쉽게 제어할 수 있다.
*/
