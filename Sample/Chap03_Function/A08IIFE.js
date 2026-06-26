console.log('---------- 즉시 실행 함수 ----------');
// Immediately Invoked Function Expression
// 1번만 실행된다
(function () {
  console.log('즉시 실행 함수 1');
})();

(function () {
  console.log('즉시 실행 함수 2');
}());

// 일반 함수는 여러번 호출이 가능하다. 즉시실행함수는 딱 1번만 실행된다.
const func = function () {
  console.log('일반함수...');
}
func();
func();
console.log('');


// Global 영역을 오염시키지 않는다.
// 이전 자바스크립트의 모듈
const jumsu = (function () {
  var clzName = '3학년 1반';
  var name = 'Adam';
  var alert = '윈도우의 경고 상자와 충돌 안남';

  var getName = function () {
    console.log(alert);
    return `${clzName} / ${name}`;
  }
  var getTotal = function (kor, eng) {
    const total = kor + eng;
    return total;
  }
  var getAvg = function (total, num) {
    const avg = total / num;
    return avg;
  }
  var display = function (total, avg) {
    console.log(`${name} / ${total} / ${avg}`);
  }

  // 외부에서 사용할 변수와 함수를 객체로 반환한다
  // ES2015부터 객체의 key이름과 값으로 오는 변수명이 동일한 경우 변수명 생략 가능
  return {
    nickname: name,
    getName,
    getTotal,
    getAvg: getAvg,
    display: display
  }
})();
// console.log(clzName);      // Error
// getTotal(100, 90);         // Error
// console.log(jumsu);
console.log(jumsu.nickname);
console.log(jumsu.getName());
const total = jumsu.getTotal(100, 80);
const avg = jumsu.getAvg(total, 2);
jumsu.display(total, avg);
console.log('');


console.log('---------- 즉시 실행 함수 매개변수 ----------');
// 내부에서 globalThis에 사용하지 않는 변수 정의 후 값 추가
; (function (global) {
  var clzName = '3학년 1반';
  var name = 'Adam';
  var alert = '윈도우의 경고 상자와 충돌 안남';

  var getName = function () {
    console.log(alert);
    return `${clzName} / ${name}`;
  }
  var getTotal = function (kor, eng) {
    const total = kor + eng;
    return total;
  }
  var getAvg = function (total, num) {
    const avg = total / num;
    return avg;
  }
  var display = function (total, avg) {
    console.log(`${name} / ${total} / ${avg}`);
  }

  // 외부에서 사용할 변수와 함수를 객체로 반환한다
  // ES2015부터 객체의 key이름과 값으로 오는 변수명이 동일한 경우 변수명 생략 가능

  // console.log(global);
  global._ = {
    nickname: name,
    getName,
    getTotal,
    getAvg: getAvg,
    display: display
  }
})(window);
console.log(window._);

const total1 = _.getTotal(100, 80);
const avg1 = _.getAvg(total, 2);
_.display(total1, avg1);
console.log('');

console.log('---------- 주의 사항 ----------');
// 즉시 실행 함수 종료 시작 앞에, 종료 뒤에 ;를 붙인다.
; (function () {
  console.log('ONE');
})();
; (function () {
  console.log('TWO');
})();
