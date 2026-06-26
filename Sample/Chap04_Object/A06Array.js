/*
  자료구조(data structure)에서 말하는 배열은 동일한 크기의 메모리 공간이 빈틈없이 연속적으로 나열된 자료구조를 말한다
  즉 배열은 하나의 데이터 타입으로 통일되어 있으며 서로 연속적으로 인접해 있다. 이러한 배열을 밀집배열(dense array)라 한다
  검색 대상 요소의 메모리 주소 = 배렬의 시작 메모리 주소 + 인덱스(0, 1, 2..) * 요소의 바이트 수

  자바스크립트의 배열은 일반적인 자료구조에서 말하는 일반적인 의미의 배열과 다르다. 
  배열의 요소를 위한 각각의 메모리 공간은 동일한 크기를 갖지 않아도 되며, 연속적으로 이어져 있지 않을 수도 있다
  배열의 요소가 연속적으로 이어져 있지 않은 배열을 희소배열(sparse array)라 한다
  자바스크립트 배열은 일반적인 배열을 흉내 낸 특수한 객체이다

  인덱스로 접근하는 경우 느리다.
  특정 요소를 삽입하거나 삭제하는 경우는 일반적인 배열보다 빠른 성능을 기대할 수 있다.

  최대 크기는 0과 2의 32승 -1 (4,294,967,296 - 1)       
*/
console.log('---------- Array [] 사용 -----------');
const arr = ['Hello', 200, true, undefined, null,
  [10, 11],
  { name: 'Adam', age: 20 },
  function (x, y) {
    return x + y;
  },
  (x, y) => x - y,
]

// 참조 => index 번호로 참조한다. 시작은 항상 0부터다
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);
console.log(arr[5][0], arr[5][1]);
console.log(arr[6].name, arr[6].age);
console.log(arr[7](10, 20));
console.log(arr[8](30, 20));
console.log('');

// 대입
arr[0] = 'Good Morning';
arr[9] = 100;
console.log(arr);
console.log('');

// 요소의 개수
console.log(arr.length);    // 10

// 마지막 요소 참조
console.log(arr[arr.length - 1]);
console.log(arr.at(-1));        // ES2022 ?
console.log('');


console.log('---------- Array(숫자) -----------');
// 변수를 저장할 방을 5개 확보 (의미 없음);
// new로 생성할때 매개변수가 1개면 확보할 방의 개수
// new로 생성할때 매개변수가 1개 이상이면 순차적으로 대입될 값
const two = new Array();
console.log(two);           // []
two[0] = 'Adam';
two[1] = 100;
two[2] = 80;
console.log(two);
console.log('');

const three = new Array(3);
console.log(three);         // [ undefined, undefined, undefined ]
console.log(three[0]);
console.log('');

const four = new Array(10, 11, 100);
console.log(four);          // [10, 11, 100]
console.log('');


console.log('---------- Array.of - ES2015 -----------');
// 개별 인자를 배열로 생성. of로 설정한 인자는 무조건 값이다
const five = Array.of(3);
const six = Array.of(3, 4, 5);
console.log(five);          // [3]
console.log(six);           // [3, 4, 5]
console.log('');

console.log('---------- Array.from - ES2015 -----------');
// 유사 배열 or 이터러블를 배열로 변환

const obj = {
  0: 'Adam',
  1: 100,
  2: 90,
  length: 3
}
console.log(obj[0], obj[1], obj[2], obj.length);
console.log(obj);
console.log(arr);

for (let i = 0; i < obj.length; i++) {
  console.log(obj[i]);
}
// for (let i = 0; i < arr.length; i++) {
//   console.log(arr[i]);
// };
arr.forEach((item) => console.log(item))
console.log('');

// 유사배열을 배열 변환 => 브라우저에서 요소를 찾으면 유사배열로 반환된다
const objArr = Array.from(obj);
// console.log(objArr);
objArr.forEach((item) => console.log(item))

// 문자(이터레이터 객체)
const strArr = Array.from('Hello');
console.log(strArr);

const strArr1 = Array.from('Hello', (item, idx) => `${idx + 1}${item}`);
console.log(strArr1);

// 위의 예제를 이용해서 배열 생성. 초기값을 할당할 배열을 생성할때 사용
const seven = Array.from({ length: 5 }, () => 0);
console.log(seven);     // [0, 0, 0, 0, 0]
