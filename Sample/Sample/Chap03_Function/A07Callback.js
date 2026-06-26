console.log('---------- 중첩함수, 콜백함수 ----------');
/*
함수는 일급객체
  1. 리터럴에 의해 생성 가능. 즉 런타임 생성이 가능
    const func = function() { }
  2. 변수나 자료구조(배열, 객체)에 저장 가능
    const arr = [10, 'Hello', function() { }, ]
  3. 함수의 인자나 리턴 값으로 사용 가능
    const one = function ( func ) { } 
  4. 동적으로 프로퍼티 생성 가능
    function Person() { }
    Person.name = 'Person Function'
*/

// 중첩함수
function one() {
  // 함수 내부에 선언된 변수는 함수 내부에서만 사용 가능한 지역변수다.
  // 외부에서 사용하려면 return으로 값을 반환 할 필요가 있다
  let x = 10;
}
one();
console.log('');



console.log('---------- 함수의 리턴 값이 될 수 있다. ----------');
function two(x) {
  console.log('outer 함수 호출', x);
}
two(2);


console.log('---------- 함수의 인자 값이 될 수 있다. ----------');
