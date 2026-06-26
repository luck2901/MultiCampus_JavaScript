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
const adam = {
  name: 'Adam',
  kor: 90,
  eng: 80,
  total: 0,           // adam.kor + adam.eng => 에러
  avg: 0,
}
console.log(adam);

// 참조 => "객체변수명.속성명"
console.log(adam.name, adam.kor, adam.eng);

// 값 할당(변경) => "객체변수명.속성명 = value"
// 속성명이 존재하면 변경, 속성명이 없으면 추가
adam.kor = 100;
adam.address = 'Seoul';
console.log(adam);

// total과 avg를 구하자
adam.total = adam.kor + adam.eng;
adam.avg = adam.total / 2;
console.log(`${adam.name} / ${adam.total} / ${adam.avg}`);
console.log('');

// new를 이용해서 생성 => 가능하지만 사용하지 말자
const eve = new Object();
console.log(eve);             // { }

// 속성을 지정할때 속성이 없으면 추가
eve.name = 'Eve';
eve.kor = 100;
eve.eng = 90;
eve.total = eve.kor + eve.eng;
eve.avg = eve.total / 2;
console.log(eve);
console.log(`${eve.name} / ${eve.total} / ${eve.avg}`);
console.log('');

// const one = {};
// console.log(one);

// const num = new Number(10);
// console.log(num);

/* 
  주의점
  1. 속성명은 반드시 자바스크립트 변수 명명규칙을 따른다
  2. 속성명으로 숫자 가능 => 유사 배열 생성
  3. 그렇지 않은 경우는 문자열 형태로 기술 
*/
const one = {
  name: 'ONE',
  'age': 30,
  0: 100,
  1: 90,
  'one-total': 0,
  ['one' + 'avg']: 0,     // 결합하면 변수로 사용 가능
  ['one-' + 'sample']: 0, // 결합하면 변수로 사용 불가. 변수이름에 -가 포함됨
  [22 + 'avg']: '22AVG',
}

/*
  참조. 
   - "객체명.속성명"
   - "객체명[속성명]"
  1. 대괄호 표기법이 반드시 필요한 경우 => 자바스크립트의 변수 명명 규칙을 따르지 않은 속성
    - 키에 특수문자(하이픈 등)가 포함된 경우: one.one-total (X) -> one['one-total'] (O)
    - 키가 숫자로 시작하는 경우: one.22avg (X) -> one['22avg'] (O)
    - 변수를 통해 동적으로 키에 접근하는 경우: one[nick] (O)

  2. 변수 참조 (one.nick vs one[nick])
    - one.nick: 객체 내에서 'nick'이라는 이름의 실제 키를 찾는다.
    - one[nick]: nick이라는 변수에 담긴 값('name')을 키로 사용하여 one.name을 찾는다.
*/

// 자바스크립트 변수 명명 규칙을 지킨 속성명은 "." 또는 ['속성명'] 둘 다 지원
console.log(one.name, one['name'], one.age, one['age']);

// 숫자는 반드시 [0], [1] 형태로 사용
console.log(one[0], one[1]);

// 자바스크립트 변수 명명 규칙을 지키지 않은 속성명은 반드시 ['속성명'] 형태만 사용 가능
console.log(one['one-total']);

one['one-total'] = one[0] + one[1];
one.oneavg = one['one-total'] / 2;      // 결합 후 결과가 변수명에 적합
one['one-avg'] = one['one-total'] / 2;  // 결합 후 결과가 변수명에 적합하지 않음
one['22avg'] = one['one-total'] / 2;
console.log(one);

const key = 'name';

// 객체의 속성을 참조하는 경우 참조하는 속성이 없는 경우는 에러가 아닌 undefined가 표시됨
console.log(one.key);         // one 객체에서 key라는 속성명을 찾음

// 변수명으로 속성명을 참조하는 경우는 반드시 [변수명] 형태로 사용 [안이 문자열이 아닌 변수명]
console.log(one['key']);      // one 객체에서 key라는 속성명을 찾음
console.log(one[key]);        // ONE
