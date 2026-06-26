console.log('---------- Object DeStructuring - ES2018 -----------');
/*
  ES6 비 구조화 할당(DeStructuring)
  배열, 객체, 반복 가능한 객체에서 값을 꺼내 그 값을 별도의 변수에 대입하는 구문.
*/
const one = { name: 'NolBu', age: 30, address: 'Seoul' };

// 한번에 필요한 값을 꺼내 새로운 객체, 배열에 각각 대입. 객체는 { }로 배열은 [ ]로 받는다
// 1. 변수명이 객체의 속성명(key)와 동일해야 한다.


// 2. 변수가 사용되고 있다면 별칭을 사용한다


// 3. 값이 넘어오지 않는 요소를 대비해서 기본값 할당


// React에서 이런 패턴이 많이 사용됨
const onAdd = function () {
  return `${x} + ${y} = ${x + y}`;
}
const onMin = function () {
  return `${x} - ${y} = ${x - y}`;
}
const parmas = { x: 10, y: 20 };



const two = {
  name: 'USER',
  age: 20,
  info: {
    address: 'Seoul',
    tel: '010-0000-0000',
  },
  arr: [10, 11],
  show() {
    console.log(`${this.name} / ${this.info.address} / ${this.arr[0]}`)
  }
};



console.log('---------- Array DeStructuring - ES2015 -----------');
const arr = [10, 11, 100, 101, 1000, 1001];

// Key가 없으므로 중복되지 않는 임의의 변수로 받아 사용한다


// 참조하지 않을 변수는 ,로 비운 상태로 정의한다


// 기본값 할당이 가능하다



const three = [
  { id: 1, name: 'NolBu', age: 35 },
  { id: 2, name: 'BangJa', age: 18 },
  { id: 3, name: 'HungBu', age: 25 },
];
