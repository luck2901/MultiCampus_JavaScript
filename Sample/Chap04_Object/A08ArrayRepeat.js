console.log('---------- Array 반복 메서드 -----------');
let arr = [10, 11, 100, 101, 1000];

let total = 0;
for (let i = 0; i < arr.length; i++) {
  // 일반적인 for 구문
  total = total + arr[i];
  // break;
}
console.log(total);
console.log('');


console.log('---------- forEach -----------');
// 기존 배열에 값을 하나씩 꺼내서 매개변수로 전달된 콜백함수를 실행
// forEach는 실행되면 에러를 발생시지지 않는 한  (throw new Error(message))
// return 구문이 있어도 중단하지 않는다.
arr = [10, 11, 100, 101, 1000];
arr.forEach(function (item, idx, self) {
  console.log(item, idx, self);
  self[idx] = self[idx] + 1000;
  return;   // forEach 구문에서 return 구문은 무시된다
});
console.log(arr);
console.log('');

arr = [10, 11, 100, 101, 1000];

total = 0;
arr.forEach(item => total = total + item);
console.log(total);
console.log('');

console.log('---------- map (불변성) ES5 -----------');
// React에서 요소의 수정에 자주 사용됨
// 순환 후 새로운 배열을 반환한다. 기존 배열은 변경하지 않음
// 원본 배열과 length 값이 동일하다.
arr = [10, 11, 100, 101, 1000];

// 값이 짝수인 요소만 *2를 한 새로운 배열을 생성
let result = arr.map(function (item, idx) {
  if (item % 2 === 0) return item * 2;
  else return item;
});
console.log(result);
console.log(arr);
console.log('');

// Array
result = arr.map(item => (item % 2 === 0) ? item * 2 : item);
console.log(result);
console.log(arr);
console.log('');

console.log('---------- filter (불변성) ES5 -----------');
// React에서 요소의 삭제에 자주 사용됨
// 순환 후 새로운 return 값이 true면 요소를 반환, false면 반환 안함 (걸러낼 경우 사용)
arr = [10, 11, 100, 101, 1000];

result = arr.filter((item, idx) => {
  if (item % 2 === 0) return true;       // result 추가
  else return false;                    // result에 추가 안함
});
console.log(result);
console.log(arr);
console.log('');

result = arr.filter((item) => {
  return (item % 2 === 0) ? true : false;
});
console.log(result);
console.log(arr);
console.log('');

console.log('---------- findIndex - ES2015 -----------');
const user = [
  { id: 1, name: 'BangJa', age: 20 },
  { id: 2, name: 'HangDan', age: 21 },
  { id: 3, name: 'ChunHang', age: 22 },
]

const getIndex = (id) => {
  // return user[id];
  const idx = user.findIndex((item) => item.id === id);
  console.log(`idx: ${idx}`);
  return user[idx];
}
result = getIndex(3);
console.log(result?.name);
console.log('');

// findIndex => 매칭 index 반환
// find => 매칭 값 자체를 반환
console.log('---------- find - ES2015 -----------');
const getItem = (id) => {
  // return user[id];
  const item = user.find((item) => item.id === id);
  console.log(`item: `, item);
  return item;
}
result = getItem(3);
console.log(result.name);
console.log('');


console.log('---------- reduce -----------');
/* 
  React의 useReducer
  배열.reduce(콜백함수, 콜백함수 첫번재 매개변수의 초기값)
  1 => acc: 0, item: 10 => 0 + 10 => return 10. 이 리턴값이 다음 실행시의 acc값
  2 => acc: 10, item: 11 => 10 + 11 => return 21. 이 리턴값이 다음 실행시의 acc값
  3 => acc: 21, item: 100 => 21 + 100 => return 121. 모든 순환 종료 => result에 대입
*/
arr = [10, 11, 100];
result = arr.reduce((acc, item) => {
  return acc + item;
}, 0);
console.log(result);


/* 
  1 acc: { }, item: 'one' => { 'one': 1 }
  2 acc: { 'one': 1 }, item: 'two' => { 'one': 1, 'two': 1 }
  3 acc: { 'one': 1, 'two': 1 }, item: 'three' => { 'one': 1, 'two': 1, 'three': 1 }
  4 acc: { 'one': 1, 'two': 1, 'three': 1 }, item: 'two' => { 'one': 1, 'two': 2, 'three': 1 } 
*/
const names = ['one', 'two', 'three', 'two', 'three', 'four'];
result = names.reduce((acc, item) => {
  if (!acc[item]) acc[item] = 1;
  else acc[item] = acc[item] + 1;

  return acc;
}, {});
console.log(result);
console.log('');


console.log('---------- 순수 함수 -----------');
// 1. 외부 참조 변수가 없어야 한다.
// 2. 함수 내부에서 외부 변경하는 작업이 없음
// 3. 매개변수가 동일하면 항상 동일한 값을 반환한다
const onIndex = (user, id) => {
  const idx = user.findIndex((item) => item.id === id);
  return user[idx];
}
result = onIndex(user, 3);
console.log(result?.name);
console.log('');

arr = [10, 11, 100, 101, 1000];

// 유명한 라이브러리. underscore, lodash
const changeValue = (oldArr, idx, value) => {
  // arr[idx] = value
  const newArr = oldArr.map((item, i) => {
    if (idx === i) return value;
    else return item;
  });
  return newArr;
}
result = changeValue(arr, 1, 3000);
console.log(result);
console.log(arr);
