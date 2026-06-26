console.log('---------- Date  -----------');
// 시간을 지정할 수도 있다
// const today = new Date('2026/12/25 12:30:45');
// const today = new Date('2027-12-25 12:30:45');
// const today = new Date(2026, 11, 25, 12, 30, 45);   // 월은 11이 12월이다

const today = new Date();

console.log(today);
console.log(today.toString());

// 날짜만
let result = today.toLocaleDateString();
console.log(result);

// 시간만
result = today.toLocaleTimeString();
console.log(result);

// 전체
result = today.toLocaleString();
console.log(result);
console.log('');


// 각 항목을 변경
today.setFullYear(2030)
today.setMonth(11);       // 12월
today.setDate(25);


// 각 값을 산출해서 조합
const year = today.getFullYear();
const month = today.getMonth() + 1;     // 0이 1월, 11일 12월
const date = today.getDate();
const day = today.getDay();             // 요일. 0이 월요일
const hour = today.getHours();
const min = today.getMinutes();
const sec = today.getSeconds();
const mill = today.getMilliseconds();   // 1000이 1초
const yoil = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
const ampm = hour < 12 ? 'AM' : 'PM';

result = `${year}-${month}-${date} ${yoil[day]} ${ampm} ${hour}:${min}:${sec} ${mill}`;
console.log(result);
console.log('');

// 날짜 차이 계산
const d1 = new Date('2030-11-31');
const d2 = new Date();

// console.log(d1.getTime());
const diff = d1.getTime() - d2.getTime();
const days = diff / (1000 * 60 * 60 * 24);
console.log(days);
console.log('');

// 1970-1-1 0:0:0 기준으로 경과된 시간을 mill초로 환산해서 반환
const millSec = Date.now();
console.log(millSec);

const two = new Date(millSec);
console.log(two.toLocaleString());
console.log('');


console.log('---------- String(유사배열)  -----------');
const x = new Number(10);
const y = new String('Hello');
const z = new Boolean(true);
console.log(x, y, z);


str = ' abc 123 DEF 456 ';
console.log(str.length);

// 1. 좌우 공백 제거
result = str.trim();
console.log(result, result.length);

// 2. 포함여부 (indexOf)
str = str.trim();
result = str.indexOf('D');
console.log(result);          // 8

result = str.indexOf('DEF');
console.log(result);          // 8

// ES2015
result = str.includes('DEF');
console.log(result);          // true

result = str.includes('DEFG');
console.log(result);          // false

// 대, 소문자로 변경
result = str.toUpperCase();   // 대문자
console.log(result);

result = str.toLowerCase();   // 소문자
console.log(result);
console.log('');

// 특정 구분자를 지정해서 문자열 배열로 반환
str = 'product/tv/samsung';
result = str.split('/');
console.log(result);

// 값 추출
result = str.substring(8, 10)
console.log(result);
