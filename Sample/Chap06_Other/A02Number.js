console.log('---------- Number -----------');
console.dir(Number);
console.log(Number.MAX_VALUE, Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_VALUE, Number.MIN_SAFE_INTEGER);
console.log('');

// 유한한 숫자인지 검사 (Infinity, NaN 제외)
console.log(Number.isFinite(10));        // true
console.log(Number.isFinite(Infinity));  // false
console.log(Number.isFinite('10'));      // false (형변환 안함)
console.log('');

// NaN인지 검사. 전역 isNaN()과 다르게 형변환하지 않음
console.log(Number.isNaN(NaN));      // true
console.log(Number.isNaN('NaN'));    // false
console.log(Number.isNaN(10));       // false
console.log('');

// 정수인지 검사
console.log(Number.isInteger(10));     // true
console.log(Number.isInteger(10.5));   // false
console.log(Number.isInteger('10'));   // false
console.log('');

// 안전한 정수 범위인지 검사
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER));       // true
console.log(Number.isSafeInteger(Number.MAX_SAFE_INTEGER + 1));   // false

let str = '123.56ABC123';
let result = Number.parseInt(str);
console.log(result, typeof result);

result = Number.parseFloat(str);
console.log(result, typeof result);
console.log('');

// 반환값은 문자열
let num = 123.4567;
result = num.toFixed(2);
console.log(result, typeof result);         // string
console.log('');

console.log('---------- Math -----------');
// 2의 3승
result = Math.pow(2, 3);
console.log(result);

// ES2016
result = 2 ** 3;
console.log(result);      // 8;
console.log('');

// 무조건 올림
num = 10.000000000001;
console.log(Math.ceil(num));    // 11

// 무조건 버림
num = 10.99999999999;
console.log(Math.floor(num));   // 10

// 반올림
num = 10.55;
console.log(Math.round(num));   // 소수점 이하에서 반올림

// 난수 발생
result = Math.random();
console.log(result);

// 0을 포함해서 0 ~ 2 => 소수점 이하를 모두 버림
result = Math.floor(Math.random() * 3);
console.log(result);

// 0을 버리고 1 ~ 3 => 소수점 이하를 모두 올림
result = Math.ceil(Math.random() * 3);
console.log(result);
console.log('');

const lotto = () => {
  const arr = [];

  while (true) {
    if (arr.length === 6) break;

    const random = Math.ceil(Math.random() * 46);
    if (!arr.includes(random)) arr.push(random);
  }

  return arr.sort((x, y) => x - y);
}
result = lotto();
console.log(result);
