console.log('---------- Array Like Object -----------');
/*
유사 배열(Array Like Object)
  1. 0 이상의 정수 값으로 프로퍼티 이름을 갖는다.
  2. length 프로퍼티가 있다.
  3. 요소의 추가, 삭제에 따라 length의 값이 변경되어야 한다.

DOM 요소를 추출하면 모두 유사배열이다. 꼭 [[Prototype]]을 확인
*/

const arrLike = {
  0: 'zero',
  1: 'one',
  2: 'two',
  length: 3,

  push(value) {
    this[this.length] = value;
    this.length++;

    return this.length;
  }
}
console.log(arrLike);
console.log(arrLike[0], arrLike[1]);

let result = arrLike.push(100);
console.log(result, arrLike);
console.log('');

// 직접 정의보다 배열의 메서드를 사용하는 것이 편리
const arr = Array.from(arrLike);
console.log(arr);

result = arr.unshift(1);
console.log(result, arr);

// for ~ in => 객체, 배열 모두 지원
for (const idx in arr) {
  console.log(idx, arr[idx]);
}
console.log('');

// for ~ of => iterable 객체만 가능 (객체는 사용 안됨)
for (const value of arr) {
  console.log(value);
}
console.log('');

// 객체
for (const key in arrLike) {
  console.log(key, arrLike[key]);
}

// 객체는 사용 불가
// for (const key of arrLike) {
//   console.log(key);
// }