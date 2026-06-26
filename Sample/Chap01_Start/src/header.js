// 주석 - head에 기술한 스크립트 
// 이 파일에서 사용할 변수, 함수 등을 정의
var name = 'Adam';
var x = 10;
var y = 20;

// 재 사용할 명령들의 집합을 묶어놓은 형태 => 함수
function onAdd() {
  var result = x + y;
  console.log(result);
}

console.log(x);
// console.log(a);              // 선언되지 않은 변수를 참조하면 에러발생
console.log('Header 세팅 완료');
