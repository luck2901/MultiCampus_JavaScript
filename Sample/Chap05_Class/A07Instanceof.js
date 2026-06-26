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
console.log(nolbu);
console.log('');

/*
  참조형은 타입 체크를 typeof로 확인하면 항상 object. 함수는 function, null은 object
  참조형은 타입 체크를 instanceof 또는 constructor를 이용
  instanceof 상속을 거슬러 올라가면서 매칭되면 true
*/
console.log(typeof nolbu);
console.log(nolbu instanceof Person);         // true
console.log(nolbu instanceof Object);         // true
console.log(nolbu instanceof Array);          // false
console.log('');

const arr = [];
console.log(arr);
console.log(typeof arr);                    // object
console.log(arr instanceof Person);         // false
console.log(arr instanceof Object);         // true
console.log(arr instanceof Array);          // true
console.log('');

console.log(nolbu.constructor);             // Person
console.log(nolbu.constructor === Person);  // true
console.log(nolbu.constructor === Object);  // false
console.log('');

console.log(arr.constructor);               // Array
console.log(arr.constructor === Array);     // true
console.log(arr.constructor === Object);    // false
console.log('');

if (typeof nolbu === 'object' && nolbu.constructor === Person) {
  console.log('Person 객체');
}
console.log('');

console.log('---------- in ----------');
// in 연산자는 상관없이 모두 검출된다
// 속성을 포함하고 있니? (prototype을 모두 검색한다)
console.log('name' in nolbu);       // true
console.log('display' in nolbu);    // true
console.log('toString' in nolbu);   // true => prototype chain에 있으면 true
console.log('');

// hasOwnProperty => prototype에 기술된 속성은 검출 안됨
console.log(nolbu.hasOwnProperty('name'));      // true
console.log(nolbu.hasOwnProperty('display'));   // false
console.log(nolbu.hasOwnProperty('toString'));  // false
