console.log('---------- Casting ----------');
// 명시적 형 변환(타입 캐스팅)
const x = 10;
console.log(`x: ${x} typeof(변수명) => ${typeof x}`);



console.log('---------- 암묵적 타입 변환 (강제 타입 변환) ----------');
num = 10.25;




console.log('---------- Number ----------');
console.log(+'');                   // 0
console.log(+'0');                  // 0
console.log(+'1');                  // 1
console.log(+'Hello');              // NaN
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
console.log('');
console.log(0);
console.log(NaN);
console.log(undefined);
console.log(null);
console.log('');

console.log('a');
console.log(1);
console.log([]);
console.log({});
console.log('');

// Falsy (거짓으로 취급되는 값)
console.log(Boolean(0));         // false
console.log(Boolean(NaN));       // false
console.log(Boolean(undefined)); // false
console.log(Boolean(null));      // false
console.log('')

console.log('----------  global 함수 ----------');
str = '123.45ABC678';



str = '';


// toFixed
num = 1234.5678;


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
