console.log('---------- Object DeStructuring - ES2018 -----------');
/*
  ES6 비 구조화 할당(DeStructuring)
  배열, 객체, 반복 가능한 객체에서 값을 꺼내 그 값을 별도의 변수에 대입하는 구문.
*/
const one = { name: 'NolBu', age: 30, address: 'Seoul' };

// const name = one.name;
// const age = one.age;

// 한번에 필요한 값을 꺼내 새로운 객체, 배열에 각각 대입. 객체는 { }로 배열은 [ ]로 받는다
// 1. 변수명이 객체의 속성명(key)와 동일해야 한다.
const { name, age } = one;
console.log(name, age);

// 2. 변수가 사용되고 있다면 별칭을 사용한다
const { name: nick, age: num } = one;
console.log(nick, num);

// 3. 값이 넘어오지 않는 요소를 대비해서 기본값 할당
const { name: nick1, age: num1 = 0, address = 'Seoul', tel = '010-2222-222' } = one;
console.log(nick1, num1, address, tel);
console.log('');

const { name: nick2, ...rest } = one;
console.log(nick2, rest);
console.log('');

// React에서 이런 패턴이 많이 사용됨
const onAdd = function (props) {
  // console.log(props);
  const { x = 0, y = 0 } = props;
  return `${x} + ${y} = ${x + y}`;
}
const onMin = function ({ x = 0, y = 0 }) {
  return `${x} - ${y} = ${x - y}`;
}

const parmas = { x: 10, y: 20, z: 30 };
console.log(onAdd(parmas));
console.log(onMin(parmas));
// console.log(onMin());      // Error. function ({x, y} = undefined)
console.log(onMin({}));       // function ( {x, y} = {} )

console.log('---------- Deeps가 깊은 경우 -----------');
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

const {
  name: name1,
  age: age1,
  info: { address: address1, tel: tel1 },
  arr: arr1,
  show } = two;
// const { address: address1, tel: tel1 } = info;
console.log(name1, age1);
console.log(address1, tel1);
console.log(arr1);

// 함수는 어디서 호출하느냐에 따라 this가 달라진다
// show();              // window.show() => this는 항상 . 앞의 객체를 메서드가 실행하면서 this로 참조
show.call(two);         // call(this로 참조할 객체, 매개변수, ...)
console.log('');


console.log('---------- Array DeStructuring - ES2015 -----------');
const arr = [10, 11, 100, 101, 1000, 1001];

// Key가 없으므로 중복되지 않는 임의의 변수로 받아 사용한다
const [a, b, c] = arr;
console.log(a, b, c);

// 참조하지 않을 변수는 ,로 비운 상태로 정의한다
const [, b1, , d1, , f1] = arr;
console.log(b1, d1, f1);

// 기본값 할당이 가능하다
const [a2 = 0, , c2, , e2, , g2 = 0] = arr;
console.log(a2, c2, e2, g2);

const [a3 = 0, b3 = 0, ...args] = arr;
console.log(a3, b3, args);
console.log('');

const three = [
  { id: 1, name: 'NolBu', age: 35 },
  { id: 2, name: 'BangJa', age: 18 },
  { id: 3, name: 'HungBu', age: 25 },
];

// 이전 방식
const bangja = three[1];
const bangjaName = bangja.name;
console.log(bangjaName);

// 디스트럭처링
const [, { name: bang }] = three;
console.log(bang);
