console.log('---------- Arguments ----------');
function one() {
  // 객체의 ES2015 메서드 "함수명() { } 정의 방식"와, Arrow 함수에는 arguments 객체가 존재하지 않는다

  // arguments는 전달되는 모든 매개변수를 관리하는 유사배열 객체이다.
  // console.log(arguments);      // 유사배열 {0: 첫번재매개변수, 1: 두번째.}

  let total = 0;
}

one();
one(1);
one(11, 2);
one(12, 2, 3);
one(13, 2, 'abc', 3);
console.log('');

console.log('---------- Rest parameters - ES2015 ----------');
// 나머지 매개변수를 모두 받아 처리하는 연산자. => ...변수명
// 순차적으로 매개변수를 대입하고 남는 값만 배열로 관리하는 순수배열 객체다



// rest는 순서대로 대입하고 남는 값만 받는다. 따라서 맨 뒤에 기술해야 한다



// 일반 함수도 사용 가능

