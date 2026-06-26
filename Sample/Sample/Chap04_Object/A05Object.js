console.log('---------- Object -----------');
const x = 10;
const str = 'Hello World';

// key의 이름과 값의 변수명이 동일한 경우 변수명은 생략 가능하다
const one = {};
console.log(one);
console.log('');


console.log('---------- 계산된 프로퍼티 이름 ----------');
// 계산된 프로퍼티 이름
for (let i = 1; i <= 3; i++) {

}
console.log(obj);
console.log('')


console.log('---------- ES2015 Method ----------');
const nolbu = {
  name: 'NolBu',
  age: 20,
  display: function () {
    console.log(`${this.name} / ${this.age}`);
  },
  // vue에서 자주 사용됨.
};
nolbu.display();


console.log('---------- JSON ----------');
const user = {
  name: 'USER',
  age: 20,
  info: {
    address: 'Seoul',
    tel: '010-0000-0000',
  },
  arr: [10, 11],
};

// 직렬화 => JSON
// JavaScript 객체 => JSON 으로 변경


// JSON Data => JavaScript 객체로 변경

