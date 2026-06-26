console.log('---------- Object ----------');
const nolbu = 'NolBu';
const kor = 100;
const eng = 80;
const total = kor + eng;
const avg = total / 2;
console.log(nolbu + '님의 총점은 ' + total + '이고 평균은 ' + avg + '입니다');
console.log(`${nolbu}님의 총점은 ${total}이고 평균은 ${avg}입니다.`);
console.log('');


// 객체 - object
// 변수명 = { 속성명: 값, 속성명: 값, ... }



/* 
  주의점
  1. 속성명은 반드시 자바스크립트 변수 명명규칙을 따른다
  2. 속성명으로 숫자 가능 => 유사 배열 생성
  3. 그렇지 않은 경우는 문자열 형태로 기술 
*/



/*
  참조. "객체명.속성명"
  1. 대괄호 표기법이 반드시 필요한 경우
    - 키에 특수문자(하이픈 등)가 포함된 경우: one.one-total (X) -> one['one-total'] (O)
    - 키가 숫자로 시작하는 경우: one.22avg (X) -> one['22avg'] (O)
    - 변수를 통해 동적으로 키에 접근하는 경우: one[nick] (O)

  2. 변수 참조 (one.nick vs one[nick])
    - one.nick: 객체 내에서 'nick'이라는 이름의 실제 키를 찾는다.
    - one[nick]: nick이라는 변수에 담긴 값('name')을 키로 사용하여 one.name을 찾는다.
*/
