console.log('---------- Instanceof ----------');

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.display = function () {
  console.log(`${this.name} / ${this.age}`);
};

const nolbu = new Person('NolBu', 30);
nolbu.display();

/*
  참조형은 타입 체크를 typeof로 확인하면 항상 object. 함수는 function, null은 object
  참조형은 타입 체크를 instanceof 또는 constructor를 이용
  instanceof 상속을 거슬러 올라가면서 매칭되면 true
*/

console.log('---------- in ----------');
// in 연산자는 상관없이 모두 검출된다
// 속성을 포함하고 있니? (prototype을 모두 검색한다)