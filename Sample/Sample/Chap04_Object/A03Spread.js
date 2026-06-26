console.log('---------- Object assign ----------');
let objA = {
  name: 'NolBu',
  age: 30,
};

let objB = {
  address: 'Seoul',
  age: 100,
};

console.log('---------- spread Object - ES2018 ----------');
objA = {
  name: 'NolBu',
  age: 30,
};

objB = {
  address: 'Seoul',
  age: 100,
};

// 얕은 복사




// 깊은 복사
const objD = {
  name: 'NolBu',
  age: 30,
};

console.log('---------- spread Array - ES2015 ----------');
const arrA = [10, 11, 100];
const arrB = [20, 21, 200];


/*
Spread 연산자가 Object.assign보다 권장되는 이유를 다음과 같다.
  1. 가독성: {...a, ...b}가 Object.assign({}, a, b)보다 훨씬 직관적.
  2. 불변성(Immutability) 유지: 원본 객체를 수정하지 않고 새로운 객체를 생성하는 패턴(React, Redux 등에서 필수)에 최적화되어 있다.
  3. 순서 제어: { name: 'New', ...objA }와 { ...objA, name: 'New' }의 차이를 통해 덮어쓰기 순서를 쉽게 제어할 수 있다.
*/
