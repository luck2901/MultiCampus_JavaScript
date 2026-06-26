console.log('---------- var scope ----------');
// var로 선언된 변수는 함수 이외의 { } 스코프를 갖지 않는다.
var i = 10;
if (true) {
  var i = 20;
  console.log('If block=> ', i);
}
console.log('Global=> ', i);

// for 순환을 위해 선언한 i 변수가 위 i 변수 값을 변경
for (var k = 0; k < 3; k++) { }
console.log('Global For=> ', k);
console.log('');

// 함수는 { } 스코프를 갖는다
var str = 'Global';

function out() {
  var str = 'Local';
  console.log('Function IN: ', str);
}
console.log('Function OUT: ', str);
console.log('');


console.log('---------- function scope ----------');
/*
실행 컨텍스트 생성: 함수가 호출되면 해당 함수의 실행 컨텍스트가 생성되어 스택에 쌓임.
렉시컬 환경(Lexical Environment) 초기화 (평가 단계):
  환경 레코드(Environment Record) 생성:
    - arguments 객체 생성: 전달된 인자들을 매핑합니다. (화살표 함수 제외)
    - 함수 선언문 등록: 함수 전체가 메모리에 등록됩니다. (호이스팅의 이유)
    - 변수 선언 등록: var는 undefined로, let/const는 초기화 없이 등록됩니다.
  외부 환경 참조(Outer Environment Reference) 설정: 이것이 'Scope Chain' 설정 단계. (상위 스코프 결정)
  this 바인딩: 호출 방식에 따라 this가 가리킬 객체를 결정.

실행 단계 (Execution Phase): 코드를 한 줄씩 실행하며 변수에 값을 할당하고 함수를 호출.
*/
const x = 'Global X';
const y = 'Global Y';


// 변수 참조범위가 함수가 정의될때 결정된다
function outer() {
  const z = 'Outer Local z';
  console.log(x, y, z);

  // 중첩함수
}

outer();
console.log('');


// 이 함수가 생성될때 이미 함수의 상위 참조가 Global로 확정된다.
// 따라서 어디서 실행되던 상위 참조범위(scope)는 Global이 된다
function foo() {
  const x = 10;
  bar();
}

function bar() {
  console.log(x);
}

bar();
