console.log('---------- Casting ----------');
// 명시적 형 변환(타입 캐스팅)
// string, number, boolean
const x = 10;
console.log(`x: ${x} typeof(변수명) => ${typeof x}`);

let str = String(x);
console.log(`str: ${str} typeof(변수명) => ${typeof str}`);

// 값이 '', 0, -0, undefined, null, NaN, false면 모두 false로 변환됨.
// 그 이외의 값이 있으면 무조건 true로 변환됨 
let bool = Boolean(x);
console.log(`bool: ${bool} typeof(변수명) => ${typeof bool}`);

let num = Number(str);
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);
console.log('');


console.log('---------- 암묵적 타입 변환 (강제 타입 변환) ----------');
num = 10.25;

// 문자로 변환 => '' + value
str = num + '';     // 빈 문자열과 + 로 연결
console.log(`str: ${str} typeof(변수명) => ${typeof str}`);

str = '' + bool;    // 빈 문자열과 + 로 연결
console.log(`str: ${str} typeof(변수명) => ${typeof str}`);     // true 라는 문자열
console.log('');

// 숫자로 변환 => +value
str = '10.25';

num = +str;
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);

num = +'10.25';
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);

// boolean을 숫자로 변경. true => 1, false => 0
num = +bool;
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);

// boolean으로 변경 => !!value
// 값이 '', 0, -0, undefined, null, NaN, false면 모두 false로 변환됨.
// 그 이외의 값이 있으면 무조건 true로 변환됨 
num = 10.25;
bool = !!num;
console.log(`bool: ${bool} typeof(변수명) => ${typeof bool}`);    // true

num = 0;
bool = !!num;
console.log(`bool: ${bool} typeof(변수명) => ${typeof bool}`);    // false
console.log('');

console.log('---------- Number ----------');
console.log(+'');                   // 0
console.log(+'0');                  // 0
console.log(+'1');                  // 1
console.log(+'Hello');              // NaN (숫자로 표현할 수 없는 경우)
console.log(+true);                 // 1
console.log(+false);                // 0
console.log(+undefined);            // NaN
console.log(+null);                 // 0
// console.log(+Symbol());          // TypeError
console.log(+{});                   // NaN
console.log(+[]);                   // 0
console.log(+[1, 2]);               // NaN
console.log(+(function () { }));    // NaN
console.log('')

console.log('---------- Boolean ----------');
console.log(!!'');
console.log(!!0);
console.log(!!NaN);
console.log(!!undefined);
console.log(!!null);
console.log('');

console.log(!!'a');
console.log(!!1);
console.log(!![]);
console.log(!!{});
console.log('');

// Falsy (거짓으로 취급되는 값)
console.log(Boolean(0));         // false
console.log(Boolean(-0));        // false
console.log(Boolean(NaN));       // false
console.log(Boolean(undefined)); // false
console.log(Boolean(null));      // false
console.log('')

console.log('----------  global 함수 ----------');
str = '123.45ABC678';

// parseInt, parseFloat는 문자열이 숫자로 시작되면 숫자뒤에 문자열이 오기 전까지를 숫자로 변환해 준다
num = window.parseInt(str);   // 정수만 반환
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);    // 123

// ES2015 이후로는 Number에도 존재
num = Number.parseFloat(str);   // 모든 숫자를 반환
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);    // 123.45

num = Number(str);              // 문자가 포함되어 있으면 변환 안됨 => NaN
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);    // NaN
console.log('');

// 숫자로 변경할 대상이 빈문자열인 경우 parseInt, parseFloat는 NaN, Number는 0으로 변환
// 빈 문자열도 형 변환을 허용할 필요가 있는 경우는 Number만 사용
str = '';
num = window.parseInt(str);
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);    // NaN

num = Number.parseFloat(str);
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);    // NaN

num = Number(str);
console.log(`num: ${num} typeof(변수명) => ${typeof num}`);    // 0

// toFixed
num = 1234.5678;
str = num.toFixed(2);
console.log(`str: ${str} typeof(변수명) => ${typeof str}`);    // 1234.57, string

/*
  타입 변환 - https://hongjw1938.tistory.com/210
  자바스크립트는 타입을 강요하지 않는다. 
  자바스크립트가 boolean 값을 예상하는 곳에 아무 타입이나 기술해도 문제가 되지 않는다. 
  값이 있으면 true로 값이 없으면 false로 변환된다. 
  또한 자바스크립트가 문자열을 예상한다면 문자열로 변환되고 숫자가 예상된다면 숫자로 변환된다.

  값	                      String	            Number	          Boolean
  undefined	                "undefined"	        NaN	              false
  null	                    "null"	            0	                false
  true	                    "true"	            1	
  false	                    "false"	            0	
  "" (빈 문자열)		                             0	               false
  "123.45" (문자열 숫자)                         123.45	           true
  "Hello" (문자) 		                            NaN	            true
  0	                        "0"		                              false
  -0	                      "0"		                              false
  1 (0이 아닌 유효 숫자)	    "1"		                              true
  -1 (0이 아닌 유효 숫자)	    "-1"		                            true
  Infinity	                "Infinity"		                      true
  -Infinity	                "-Infinity"		                      true
  NaN	                      "NaN"		                            false
  ({}) (객체)			          [object, object]                     true
  Math                     [object, Math]                      true
  [ ] (빈 배열)	            ""	                0	                true
  [2] (숫자 요소 1개)	      "2"	                 2	               true
  [10, 11] (임의의 배열)	   join( ) 메서드 이용	 NaN	            true
  임의의 함수		             function(){}        NaN	            true
*/
