console.log('---------- Operator ----------');
/*
자바스크립트에서는 산술 연산 과정에서 0으로 나누거나 오버플로, 언더플로가 발생해도 에러를 발생하지 않는다. 
오버플로의 경우는 Infinity를 언더플로가 발생하면 -Infinity를 반환한다.

한 가지 예외는 0을 0으로 나누는 경우는 정의되어 있지 않아 이 결과는 특별한 값 NaN(숫자가 아님)이 반환된다. 
이는 무한대를 무한대로 나누거나, 음수의 제곱근을 구하거나 숫자로 변환할 수 없는 피연산자에 산술 연산자를 적용하려 할 때도 NaN가 반환된다.
*/
let x = 10;
let y = 3;

// 이항 산술 연산자
let result = x + y;
console.log(x + ' + ' + y + ' = ' + result);

result = x - y;
console.log(`${x} - ${y} = ${result}`);

result = x * y;
console.log(`${x} * ${y} = ${result}`);

result = x / y;
console.log(`${x} / ${y} = ${result}`);

// 나머지 값
result = x % y;
console.log(`${x} % ${y} = ${result}`);
console.log('');

console.log('---------- 단항 산술 연산자. ++, --, +, - ----------');
// 대입에서는 변수명이 앞에 있으면 선 대입 후 증가
// ++이 앞에 있음면 선 증가, 후 대입
let z = 10;

// 자신의 변수에 1을 증가
z = z + 1;
console.log(`z: ${z}`);     // 11

// 자신의 값에서 1씩 더하거나 빼는 경우는 ++ 또는 --를 사용
z = 10;
z++;        // z = z + 1 와 동일
console.log(`z: ${z}`);     // 11

z = 10;
++z;        // z = z + 1 와 동일
console.log(`z: ${z}`);     // 11
console.log('');

// 대입에서는 ++의 위치에 따라 달라진다
// 대입변수명 = 변수++; => ++ 변수 뒤에 있으면 선 대입, 후 증가
z = 10;
result = z++;
console.log(z, result);     // 11, 10

// 대입변수명 = ++변수; => ++ 변수 앞에 있으면 선 증가, 후 대입
z = 10;
result = ++z;
console.log(z, result);     // 11, 11
console.log('');

x = 10;
y = 20;
result = ++x + y++;
console.log(x, y, result);  // 11, 21, (11 + 20 = 31)

// --도 동일하게 1씩 감소
x = 10;
y = 20;
result = --x + y--;
console.log(x, y, result);  // 9, 19, (9 + 20 = 29)
console.log('');


// + 단항 연산자는 피연산자에게 어떠한 효과도 없다. 음수를 양수로 반환하지도 않는다
// 암묵적인 타입 변환은 일어난다 (암묵적 타입 변환 또는 타입 강제 변환이라 한다)
x = '10';
if (typeof x !== 'number') {
  x = +x;     // 형변환
}
console.log(x, typeof x);
console.log('');

// - 단항 연산자는 피연산자 부포를 반전한 값을 숫자타입으로 변환해 반환.
// 이때 반전한 값을 생성해 반환. 따라서 부수 효과는 없음
x = '10';
if (typeof x !== 'number') {
  x = -x;     // 형변환 (부호도 같이 변경됨)
}
console.log(x, typeof x);       // 부호가 -로 변경 (값이 변경됨)
console.log('');


console.log('---------- 할당 연산자. +=, -=, *=, /=, %= ----------');
// 자신의 변수에 1 이상의 값이 증가, 감소, 곱하기 등이 이루어지는 경우
x = 0;
x = x + 2;      // x += 2;

x = 10;
x += 5;         // x = x + 5; 와 동일
console.log(`x += 5 결과: ${x}`);

x %= 3;         // x = x % 3; 와 동일
console.log(`x %= 3 결과: ${x}`);
console.log('');

console.log('---------- 특수 값 확인 ----------');
console.log(10 / 0);                // Infinity
console.log(10 / -0);               // -Infinity
console.log(0 / 0);                 // NaN
console.log(Infinity / Infinity);   // NaN
console.log('Apple' - 10);          // NaN

