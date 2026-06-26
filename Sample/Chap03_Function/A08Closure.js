console.log('---------- Closure ----------');
/*
closure
  클로저는 특정 데이터를 가두어 두고, 오직 허락된 함수를 통해서만 그 데이터를 조작하게 만드는 '안전한 금고'와 같다.
  상태 유지: 현재 상태를 기억하고 변경된 내용을 계속 유지한다.
  전역 변수 사용 억제: 의도치 않은 외부의 간섭(오염)을 방지한다.
  정보 은닉: 외부에서 변수에 직접 접근하는 것을 차단한다.
*/
let num = 0;
const incOne = function () {
  ++num;
  console.log(num);
};
incOne();
incOne();
num = 100;
incOne();
console.log('');


const incTwo = function () {
  let num = 0;
  ++num;
  console.log(num);
};
incTwo();
incTwo();
incTwo();
console.log('');

// 클로저 구조
const incThree = function (n) {
  let x = n;

  const increase = function () {
    ++x;
    console.log(x);
  }

  return increase;
};
const inner = incThree(0);
inner();
inner();
inner();
console.log('');

const innerTwo = incThree(10);
innerTwo();
innerTwo();
innerTwo();
console.log('');



console.log('---------- 순수 함수 ----------');
/*
  1. 외부 변수를 참조하지 않는다.
  2. 부수효과가 없어야 한다 (외부 변수를 변경하지 않는다)
  3. 동일한 매개변수가 오면 동일한 값을 리턴해야 한다
*/

const arr = [10, 11, 100, 101, 1000];

const getDouble = () => {

}




