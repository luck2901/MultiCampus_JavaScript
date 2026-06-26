console.log('---------- 중첩함수, 콜백함수 ----------');
/*
함수는 일급객체
  1. 리터럴에 의해 생성 가능. 즉 런타임 생성이 가능
    const func = function() { }
  2. 변수나 자료구조(배열, 객체)에 저장 가능
    const arr = [10, 'Hello', function() { }, ]
  3. 함수의 인자나 리턴 값으로 사용 가능
    const one = function ( func ) { } 
  4. 동적으로 프로퍼티 생성 가능
    function Person() { }
    Person.name = 'Person Function'
*/

// 중첩함수
function one() {
  // 함수 내부에 선언된 변수는 함수 내부에서만 사용 가능한 지역변수다.
  // 외부에서 사용하려면 return으로 값을 반환 할 필요가 있다
  var x = 10;

  return x;
}
let result = one();
// console.log(x);      // 에러. 함수 내부에 선언된 변수는 함수 내부에서만 참조 가능
console.log(result);
console.log('');


console.log('---------- 함수의 리턴 값이 될 수 있다. ----------');
function two(x) {
  // 이 매개변수도 함수의 내부 변수로 정의된다
  console.log('outer 함수 호출', x);

  const inner = function () {
    console.log(`inner function ${x}`);
    return undefined;
  }

  // inner();
  return inner;         // 함수리터럴(문자값) => 주소값
  // return inner();    // ()를 만나는 순간 함수로써 실행
}
// console.log(x);
result = two(2);
console.log(result);
result();               // 반환값 함수리터럴을 함수로써 실행 => ()
console.log('');


console.log('---------- 함수의 인자 값이 될 수 있다. ----------');

const three = function (x, y, op) {
  let result = 0;

  switch (op) {
    case '+':
      result = x + y;
      console.log(`${x} + ${y} = ${result}`);
      break;
    case '-':
      result = x - y;
      console.log(`${x} - ${y} = ${result}`);
      break;
    case '*':
      result = x * y;
      console.log(`${x} * ${y} = ${result}`);
      break;
    default:
      console.log(`값이 전달되지 않았습니다...`);
      break;
  }
}
three(10, 20, '+');
three(30, 20, '*');
console.log('');


const four = (x, callback) => {
  console.log(x);

  const result = 2 ** x;
  // console.log(callback);
  callback(result)
}

const fourInner = (value) => {
  console.log(`four inner function: ${value}`);
}
four(3, fourInner);
console.log('');

const five = (x, y) => {
  const result = x + y;

  return result;
}
result = five(10, 20);
console.log(result * 2);
console.log(result / 2);
console.log('');

const six = (x, y, callback) => {
  const result = x + y;

  callback(result)
}

six(10, 20, function (value) {
  console.log(value * 2);
});
six(10, 20, value => console.log(value / 2));

const sixInner = (value) => console.log(value - 2);
six(10, 20, sixInner);
console.log('');

const arr = [10, 11]
const arrInner = (item) => console.log(item);
arr.forEach(arrInner);
console.log('');

/*
// setTimeout은 지정한 시간(1000 => 1초) 후에 전달한 콜백함수가 실행된다
setTimeout(() => {
  console.log('setTimeout');
}, 1000);

// setTimeout은 지정한 시간(1000 => 1초) 마다 전달한 콜백함수가 실행된다
const interval = setInterval(() => {
  // console.log(new Date().toLocaleString());
  document.getElementById('app').innerHTML = new Date().toLocaleString()
}, 1000);

setTimeout(() => {
  // setInterval은 메모리에 상주. 필요 없으면 삭제
  clearInterval(interval)
}, 3000);
*/


const getResult = (ms, callback) => {
  // throw Error => 강제적으로 에러 발생
  if (ms < 1000) throw Error('시간이 너무 짧습니다');
  else {
    // 서버로부터 데이터를 가져온다고 가정. ms 초만큼 시간이 걸림
    setTimeout(() => {
      const result = 3000;
      console.log(`result1: ${result}`);

      // return result;     // setTimeout(이벤트루프) 가 처리

      // result라는 변수를 외부에서 참조할 수 없어서 내부에서 result를 이용한 내부 처리
      setTimeout(() => {
        const value = result + 2000;
        console.log(`value: ${value}`);
        // console.log(callback);

        callback(value);
      }, result)
    }, ms)
  }
}

const getValue = (x) => {
  // console.log(x);
  setTimeout(() => {
    const value = x + 2000;
    console.log(`last: ${value}`);
  }, x)
}
getResult(1500, getValue);
