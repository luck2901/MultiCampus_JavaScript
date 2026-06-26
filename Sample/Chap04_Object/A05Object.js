console.log('---------- Object -----------');
const x = 10;
const str = 'Hello World';

// key의 이름과 값의 변수명이 동일한 경우 변수명은 생략 가능하다
const one = {
  x: x,
  str: str,   // 2015 이전에는 객체의 마지막에 ,를 추가하면 에러 발생
};
const two = { x, str, };
console.log(one);
console.log(two);
console.log('');


console.log('---------- 계산된 프로퍼티 이름 ----------');
// 계산된 프로퍼티 이름
const three = {}
for (let i = 1; i <= 3; i++) {
  three['prefix' + i] = i * 100;
}
console.log(three);
console.log(three.prefix1);
console.log('')


console.log('---------- ES2015 Method ----------');
const nolbu = {
  name: 'NolBu',
  age: 20,
  display: function () {
    console.log(`${this.name} / ${this.age}`);
  },
  // vue에서 자주 사용됨.
  show() {
    console.log(`SHOW: ${this.name} / ${this.age}`);
  },
};
nolbu.display();
nolbu.show();

console.dir(nolbu.display);
console.dir(nolbu.show);      // prototype와 argument가 없는 가벼운 메서드
console.log('');

// prototype
new nolbu.display();      // 생성자 호출 => prototype의 constructor이 실행됨
// new nolbu.show();      // prototype이 없다 => 에러
console.log('');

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

// 직렬화 => JSON . 유니코드도 문자화
// JavaScript 객체 => JSON 으로 변경
const jsonData = JSON.stringify(user);
console.log(jsonData);

// JSON Data => JavaScript 객체로 변경
const jsData = JSON.parse(jsonData);
console.log(jsData);
