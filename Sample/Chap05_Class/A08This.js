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
console.log(nolbu);

// 1. 디스트럭처링 문제
const { display } = nolbu;
// console.log(display);
// console.log(window);
console.log(globalThis);        // ES2015? => 실행 환경의 최상위 객체
display();                      // this => window
display.call(nolbu);            // 함수 내부의 this를 nolbu로 변경해서 실행해라
console.log('');



// 2. 중첩 함수 내부에서 this는 무조건 window(globalThis)
console.log('---------- 함수 내부의 this -----------');
// 객체 내부 메소드 내부의 함수.
var count = 100;

const myObj = {
  count: 0,
  visit() {
    // 함수 내부의 함수에서 this 참조는 무조건 globalThis를 참조한다
    // 이 위치까지에서의 this는 myObj

    function inner(x) {
      this.count = this.count + x;
      console.log(this.count);        // 102
    }

    inner(2);
  },
};

myObj.visit();
console.log('');

console.log('---------- 편법 that ----------');
count = 100;

const oneObj = {
  count: 0,
  visit() {
    // 함수 내부의 함수에서 this 참조는 무조건 globalThis를 참조한다
    // 이 위치까지에서의 this는 myObj
    // console.log(this);
    const _this = this;     // this는 oneObj

    function inner(x) {
      _this.count = _this.count + x;
      console.log(_this.count);
    }

    inner(2);               // 2
  },
};

oneObj.visit();
console.log('');

console.log('---------- Arrow ----------');
count = 100;

const arrowObj = {
  count: 0,
  visit() {
    const inner = (x) => {
      this.count = this.count + x;
      console.log(this.count);
    }

    inner(7);               // 7
  },
};

arrowObj.visit();
console.log('');



console.log('---------- call, apply, bind ----------');
count = 100;

const twoObj = {
  count: 0,
  // 이 함수 내부를 수정할 수 없다는 가정하에....
  visit() {
    function inner(x) {
      this.count = this.count + x;
      console.log(this.count);
    }

    inner(3);               // 103 

    // 함수명.call(this로 참조할 객체, 매개변수, ....)
    // inner를 실행할때 함수 내부의 this를 모두 twoObj로 치환해서 실행, 매개변수값은 4 전달
    inner.call(this, 4);          // 4 => 이 위치에서 this는 twoObj

    // 함수명.apply(this로 참조할 객체, [매개변수, ....])
    // inner를 실행할때 함수 내부의 this를 모두 twoObj로 치환해서 실행, 매개변수값은 5 전달
    inner.apply(twoObj, [5]);     // 9

    // const newFunc = 함수명.bind(this로 참조할 객체)
    // newFunc 함수는 지정된 객체를 this로 설정한 새로운 함수를 작성해 반환한다.
    const newInner = inner.bind(twoObj);
    // console.log(newInner);
    newInner(6);                  // 15
  },
};

twoObj.visit();
console.log('');

console.log('---------- copy ----------');
const person = {
  name: 'NolBu',
  display: function () {
    console.log(this.name);
  },
};

const emp = { name: 'HungBu' };
emp.display = person.display;
console.log(emp);
emp.display();

const adam = { name: 'Adam' };
person.display.call(adam);
person.display.apply(adam, []);
console.log('');

console.log('---------- Arrow Function은 호출한 곳의 상위 {}가 this ----------');
const one = {
  name: 'NolBu',
  age: 20,
  display: function () {
    console.log(`${this.name} / ${this.age}`);
  },
  show() {
    // console.log(this);   // one 객체
    console.log(`SHOW: ${this.name} / ${this.age}`);
  },
  // view 함수는 this가 없다.
  // 따라서 상위 객체의 user의 this인 window를 내부 this로 참조한다
  // Object 객체 내부에서 this를 참조하는 메서드는 Arrow 함수로 사용하지 않는다
  view: () => {
    // console.log(this);     // window
    console.log(`SHOW: ${this.name} / ${this.age}`);
  },
};
one.display();
one.show();
one.view();
