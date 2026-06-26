console.log('---------- Array -----------');
let arr = [10, 11, 100, 101, 1000, 11, 100];

// 1. 배열의 크기
console.log(arr.length);        // 7

// 2. 배열의 마지막 요소
console.log(arr[6]);
console.log(arr[arr.length - 1]);
console.log(arr.at(-1), arr.at(-2));    // 100 11
console.log('');

// 3. length로 방의 크기 조절
arr.length = 20;
console.log(arr);

arr.length = 3;       // 이후 값은 삭제된다
console.log(arr);     // [10, 11, 100]

arr[10] = 1000;
console.log(arr);     // [10, 11, 100, empty × 7, 1000]
console.log('');


console.log('---------- 추가, 삭제 - 부수효과가 있음(원본이 변경된다) -----------');
arr = [10, 11, 100, 101, 1000, 11, 100];

// 1. 배열의 맨 뒤에 값 추가
// arr[arr.length] = 20;        // 이 방법도 가능
let result = arr.push(20);      // result는 추가 후 요소의 개수
console.log(result, arr);

// 2. 배열의 맨 앞에 값 추가
// arr[0] = 2;                      // 이 방법도 가능
result = arr.unshift(2);      // result는 추가 후 요소의 개수
console.log(result, arr);

// 3. 배열의 맨 뒤에 값 삭제
result = arr.pop();           // result는 삭제된 요소의 값
console.log(result, arr);

// 4. 배열의 맨 앞에 값 삭제
result = arr.shift();           // result는 삭제된 요소의 값
console.log(result, arr);
console.log('');

// 배열의 중간 요소의 값을 추가, 삭제, 변경
// 배열.splice(시작위치, 몇개) => 시작위치에서 지정한 개수만큼 삭제
// 배열.splice(시작위치, 몇개, 치환값) => 시작위치에서 지정한 개수만큼을 치환값으로 변경
//    몇개가 0이면 추가
arr = [10, 11, 100, 101, 1000, 11, 100];
result = arr.splice(3, 2);
console.log(result, arr);

arr = [10, 11, 100, 101, 1000, 11, 100];
result = arr.splice(3, 1, 201, 202);
console.log(result, arr);

// 삭제 없이 추가
arr = [10, 11, 100, 101, 1000, 11, 100];
result = arr.splice(3, 0, 201, 202);
console.log(result, arr);

// 3개를 삭제하고 1개를 추가
arr = [10, 11, 100, 101, 1000, 11, 100];
result = arr.splice(3, 3, 301);
console.log(result, arr);
console.log('');


console.log('---------- 추가 부수효과가 없음(불변성) -----------');
arr = [10, 11, 100, 101, 1000, 11, 100];

// 배열 뒤에 값을 추가한 새로운 배열을 반환
result = arr.concat(20, 21);
console.log(result);
console.log(arr);

result = [...arr, 30, 31];
console.log(result);
console.log(arr);
console.log('');

result = arr.concat([20, 21]);    // 평탄화 작업을 해 준다
console.log(result);
console.log(arr);

result = [...arr, ...[30, 31]];   // 평탄화 작업 안해준다
console.log(result);
console.log(arr);
console.log('');

console.log('---------- 포함 여부 -----------');
arr = [10, 11, 100, 101, 1000, 11, 100];
result = arr.indexOf(11);
console.log(result);        // 1

// 위치 지정
result = arr.indexOf(11, 3);
console.log(result);        // 5

// 값이 없으면 -1 반환
result = arr.indexOf(1100);
console.log(result);        // -1

if (arr.indexOf(2000) < 0) arr.push(2000);
console.log(arr);
console.log('');

// ES2015 => include
result = arr.includes(11);
console.log(result);        // true

result = arr.includes(30);
console.log(result);        // false

if (!arr.includes(5000)) arr.push(5000);
console.log(arr);
console.log('');


console.log('---------- 문자열로 변환 -----------');
arr = [10, 11, 100, 101, 1000, 11, 100];

result = arr.join();      // ,로 이어서 문자열로 반환
console.log(result);

result = arr.join(' * ');
console.log(result);
console.log('');

const twoArr = result.split(' * ');
console.log(twoArr);
console.log('');

console.log('---------- Sort - 부수효가 있음(원본이 변경됨) -----------');
arr = [10, 11, 100, 101, 1000, 11, 100];

// unicode 값으로 sort
result = arr.sort();
console.log(arr);
console.log(result);
console.log(result === arr);    // true

arr = [10, 11, 100, 101, 1000, 11, 100];
// result = arr.sort((x, y) => {
//   if (x > y) return 1
//   else if (x < y) return -1
//   else return 0
// });
const compare = (x, y) => {
  if (x > y) return 1
  else if (x < y) return -1
  else return 0
}
result = arr.sort(compare);
console.log(arr);

// 간편 방식
arr = [10, 11, 100, 101, 1000, 11, 100];
arr.sort((x, y) => x - y)
console.log(arr);

// sort 뒤집기
arr.reverse();
console.log(arr);
console.log('');

const objArray = [
  { name: 'B', age: 45 },
  { name: 'C', age: 25 },
  { name: 'A', age: 35 },
];

const objCompare = (key) => {
  const compare = (x, y) => {
    if (x[key] > y[key]) return 1;
    else if (x[key] < y[key]) return -1
    else return 0
  }

  return compare;
}
objArray.sort(objCompare('age'));
console.log(objArray);
