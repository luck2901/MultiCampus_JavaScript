console.log('---------- Object this ----------');
const user = {
  name: 'NolBu',
  age: 20,
  display() {
    console.log(`${this.name} / ${this.age}`);
  },
};

// method를 호출한 객체. 즉 .앞의 객체
user.display();

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.display = function () {
  console.log(`${this.name} / ${this.age}`);
};

const nolbu = new Person('Nolbu', 20);
nolbu.display();
console.log('');


console.log('---------- 함수 내부의 this -----------');
// 객체 내부 메소드 내부의 함수.
var count = 100;

const myObj = {
  count: 0,
  visit: function () {
    // 함수 내부의 함수에서 this 참조는 무조건 globalThis를 참조한다
    // 이 위치까지에서의 this는 myObj
    function inner(x) { }

    inner(2);
  },
};

myObj.visit();
console.log('');

console.log('---------- 편법 that ----------');
count = 100;


console.log('---------- call, apply, bind ----------');
count = 100;


console.log('---------- copy ----------');
const person = {
  name: 'NolBu',
  display: function () {
    console.log(this.name);
  },
};

const emp = { name: 'HungBu' };

console.log('---------- Arrow Function은 호출한 곳의 상위 {}가 this ----------');
const one = {
  name: 'NolBu',
  age: 20,
  display: function () {
    console.log(`${this.name} / ${this.age}`);
  },
  show() {
    console.log(`SHOW: ${this.name} / ${this.age}`);
  },
  // view 함수는 this가 없다.
  // 따라서 상위 객체의 user의 this인 window를 내부 this로 참조한다
  // Object 객체 내부에서 this를 참조하는 메서드는 Arrow 함수로 사용하지 않는다
};
one.display();
one.show();
