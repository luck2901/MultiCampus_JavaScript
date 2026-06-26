console.log('---------- Number -----------');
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


console.log('---------- Math -----------');
// 2의 3승


// 무조건 올림
num = 10.000000000001;


// 무조건 버림
num = 10.99999999999;


// 반올림
num = 10.45;


// 난수 발생
