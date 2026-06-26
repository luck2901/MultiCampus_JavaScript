console.log('---------- Conditional Statument ----------');
// var 변수는 함수를 제외한 { } scope를 갖지 않는다.
let kor, eng, avg;
kor = 100;
eng = 90;
avg = (kor + eng) / 2;


console.log('---------- 단순 IF ----------');
/*
  if(조건) {
    조건이 참이면 실행할 명령들...
    조건이 참이면 실행할 명령들...
    ...
  }
  조건이 거짓이면 여기로 이동한다. 즉 if { } 명령은 실행 안됨
*/
// 조건이 참인 경우만 실행할 명령이 있는 경우 
// avg = 79;
console.log('1. 단순 IF 시작');
if (avg >= 80) {
  console.log('2, 평가가 종료되었습니다');
  console.log('3. 합격입니다');
}
console.log('4. 단순 IF 종료');
console.log('');


console.log('---------- IF ~ ELSE ----------');
/*
  IF ~ ELSE => 조건이 참일때와 거짓일때 실행할 구문이 구분되어 있는 경우
  if의 { }은 조건이 참이면 실행할 명령들
  else의 { }는 조건이 거짓이면 실행할 명령을 기술한다
*/
// avg = 79;
console.log('1. IF ~ ELSE 시작');
if (avg >= 80) {
  // 조건이 참인경우 실행할 명령
  console.log('2, 평가가 종료되었습니다');
  console.log('3. 합격입니다');
} else {
  // 조건이 거짓일때 실행할 명령
  console.log('5, 성적 미달입니다');
  console.log('6. 불 합격입니다');
}
console.log('4. IF ~ ELSE 종료');
console.log('');


console.log('---------- 다중 IF ----------');
// 조건을 1번 이상 체크해야 하는 경우
avg = 51;
let hakjum = 'F';
console.log('1. 다중 IF 시작');
if (avg >= 90) {
  console.log('2, 우수한 성적입니다');
  hakjum = 'A';
} else if (avg >= 80) {
  console.log('3, 평균 성적입니다');
  hakjum = 'B';
} else if (avg >= 70) {
  console.log('4, 평균 성적 이하입니다');
  hakjum = 'C';
} else {
  console.log('5, 논평할 가치가 없습니다');
}
console.log('6. 다중 IF 종료');
console.log(hakjum)
console.log('');


console.log('---------- switch ----------');
/*
switch => 다중 if 구문에서 조건이 === 의 경우만 switch로 변경 가능
if (month === 1 && month === 3 && month === 5) {
  day = 31;
} else if (month === 2) {
  day = 28;
} else if (month === 4) {
  day = 30
}
...
*/
const year = 2000;
const month = 1;
let day = 0;

switch (month) {
  case 1:           // if(month === 1)
  case 3:
  case 5:
  case 7:
  case 8:
  case 10:
  case 12:
    day = 31;
    break;          // 전체 switch 구문을 벗어난다. 기술하지 않으면 아래 구문이 실행됨
  case 2:           // if(month === 2)
    day = 28;
    break           // break는 세미콜론을 생략해도 break; 형태로 뒤에 바로 추가해 준다
  case 4: case 6: case 9: case 11:
    day = 31;
    break;
}
console.log(`${year}년 ${month}월은 ${day}일 입니다`);
console.log('');
