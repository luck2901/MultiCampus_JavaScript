console.log('---------- Arguments ----------');
function one() {
  // 객체의 ES2015 메서드 "함수명() { } 정의 방식"와, Arrow 함수에는 arguments 객체가 존재하지 않는다

  // arguments는 전달되는 모든 매개변수를 관리하는 유사배열 객체이다.
  // console.log(arguments);      // 유사배열 { 0: 첫번재매개변수, 1: 두번째 }

  let total = 0;

  for (let i = 0; i < arguments.length; i++) {
    if (typeof arguments[i] === 'number') {
      total = total + arguments[i]
    }
  }
  console.log(total);
}

// console.dir(one);
one();
one(1);
one(11, 2);
one(12, 2, 3);
one(13, 2, 'abc', 3);
console.log('');


const two = function (x) {
  let total = 0;

  // arguments는 항상 모든 매개변수 값을 관리한다
  for (let i = 0; i < arguments.length; i++) {
    if (typeof arguments[i] === 'number') {
      total = total + arguments[i]
    }
  }
  console.log(`x: ${x}, total: ${total}`);
}

// console.dir(one);
two();
two(1);
two(11, 2);
two(12, 2, 3);
two(13, 2, 'abc', 3);
console.log('');


// arrow 함수에는 arguments 객체가 없음. 사용하면 에러 발생
const three = (x) => {
  let total = 0;

  for (let i = 0; i < arguments.length; i++) {
    if (typeof arguments[i] === 'number') {
      total = total + arguments[i]
    }
  }
  console.log(`x: ${x}, total: ${total}`);
}

console.dir(three);     // arguments 객체 내용이 에러 객체
// three();             // 호출하면 에러 발생
console.log('');


console.log('---------- Rest parameters - ES2015 ----------');
// 나머지 매개변수를 모두 받아 처리하는 연산자. => ...변수명
// 순차적으로 매개변수를 대입하고 남는 값만 배열로 관리하는 순수배열 객체다
function four(...rest) {
  let total = 0;

  // console.log(rest);          // 순수 배열 객체
  // console.log(arguments);     // 유사 배열 이라는 오브젝트 객체

  // Arrow 함수 아래에 바로 if 구문이 1줄 존재해도 한줄에 사용 할 수 없음 (if 구문은 { } 포함한 여러줄이다 )
  rest.forEach((item) => {
    if (typeof item === 'number') {
      total += item;
    }
  })
  console.log(total);
}

// console.dir(one);
four();
four(1);
four(11, 2);
four(12, 2, 3);
four(13, 2, 'abc', 3);
console.log('');

const five = function (...rest) {
  let total = 0;
  rest.forEach((item) => {
    if (typeof item === 'number') {
      total += item;
    }
  })
  console.log(total);
}
five();
five(1);
five(11, 2);
five(12, 2, 3);
five(13, 2, 'abc', 3);
console.log('');


// Arrow 함수도 사용 가능
const six = (...rest) => {
  let total = 0;
  rest.forEach((item) => {
    if (typeof item === 'number') {
      total += item;
    }
  })
  console.log(total);
}
six();
six(1);
six(11, 2);
six(12, 2, 3);
six(13, 2, 'abc', 3);
console.log('');

// rest는 순서대로 대입하고 남는 값만 받는다. 따라서 맨 뒤에 기술해야 한다
// rest는 초기화 값을 할당 할 수 없다
const seven = (x = 0, ...rest) => {
  let total = 0;
  rest.forEach((item) => {
    if (typeof item === 'number') {
      total += item;
    }
  })
  console.log(`x: ${x}, total: ${total}`);
}
seven();
seven(1);
seven(11, 2);
seven(12, 2, 3);
seven(13, 2, 'abc', 3);
console.log('');


