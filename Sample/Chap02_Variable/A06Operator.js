console.log('---------- 비교 연산자 ----------');
// >, < , <=, >=, ==(같다, 폐기), ===(같다), !=(같지 않다. 폐기), !==(같지 않다)
// 조건 연산의 결과는 항상 true, false => boolean 타입
let x = 10;
let y = 3;

let result = x > y;
console.log('x > y => ' + result);

result = x >= y;
console.log(`x >= y => `, result);
console.log('');

console.log('---------- 동등 비교. 결과 예측 어려움 ----------');
// == 는 자동 형변환을 한다
result = x == y;
console.log(`x == y => `, result);

result = x != y;
console.log(`x != y => `, result);
console.log('');

console.log(`'0' == '' => `, '0' == '');                // false
console.log(`0 == '' => `, 0 == '');                    // true
console.log(`0 == '0' => `, 0 == '0');                  // true
console.log(`false == 'false' => `, false == 'false');  // false
console.log(`false == '0' => `, false == '0');          // true
console.log(`false == null => `, false == null);        // false
console.log(`false == undefined => `, false == undefined);     // false
console.log('');

console.log('---------- 일치 비교 ----------');
/*
  일치 비교. 이후 ==와 !=는 사용하지 않는다.
  동등 비교는 자동 형 변환을 한다.
  true == 1 은 true가 1로 자동 형변환되어 1 == 1 => true
  숫자와 연산될때 true는 1로, false는 0으로 자동 형변환 된다
*/
x = true;
y = 1;

// ===는 일단 비교하는 변수의 타입부터 체크한다
result = x == y;
console.log(`true == 1 => `, result);
console.log('');

result = x === y;
console.log(`true === 1 => `, result);
console.log('');

// === 또는 !== 먼저 타입 체크 후 타입이 같지 않으면 무조건 false를 반환
console.log(`'0' === '' => `, '0' === '');                // false
console.log(`0 === '' => `, 0 === '');                    // false
console.log(`0 === '0' => `, 0 === '0');                  // false
console.log(`false === 'false' => `, false === 'false');  // false
console.log(`false === '0' => `, false === '0');          // false
console.log(`false === null => `, false === null);        // false
console.log(`false === undefined => `, false === undefined);     // false
console.log('');

// 같지 않다
console.log(`false === undefined => `, false !== undefined);     // true
console.log('');

console.log('---------- 3항 연산자----------');
// 변수 = (조건) ? 조건이 참이면 대입할 값 : 조건이 거짓이면 대입 값
const name = 'NolBu';

result = (name === 'Adam') ? '관리자' : '일반유저';
console.log(result);

console.log(`${name}은 ${(name === 'Adam') ? '관리자' : '일반유저'}`);
