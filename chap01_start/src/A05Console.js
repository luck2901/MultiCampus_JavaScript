
console.log('---------- console ----------');
console.log('LOG');               // 일반적인 텍스트로 표시
console.info('INFO');             // log와 동일
console.trace('TRACE');           // 일반텍스트. 추적 경로를 표시한다.
console.warn('WARN');             // 경고. 노란색 텍스트. 추적 경로를 표시한다.
console.error('ERROR');           // 에러로 표시. 빨강색 텍스트. 추적 경로를 표시한다.

// 시간측정
// 시간은 밀리초로 표시된다. ms => 1000이 1초
console.time('이 문구가 END와 동일해야 한다');
for (var i = 0; i < 10000000; i++) { };
console.timeEnd('이 문구가 END와 동일해야 한다');

function onAdd() {
  var result = 10 + 20;
  return result;
};
console.log(onAdd);       // 텍스트. 즉 함수를 문자열로 표시
console.dir(onAdd);       // 객체. dir은 구조를 보여준다

console.log('');          // 콘솔창에 한줄 띄우기

console.log('---------- 문자 표시 ----------');
// 문자는 1글자 이상 기술하는 경우 ' 또는 "로 묶는다 (둘 다 허용)
var str1 = 'Hello';
var str2 = "World";
var num1 = 10;
var num2 = 20;

// console.log error 모두 ,로 여러개를 나열해 표시할 수 있다
console.log(str1, str2, num1, num2);

// 문자열과 변수 또는 변수와 문자열을 연결하는 경우는 + 연산자를 사용
// 결과는 항상 문자열이 된다
console.log('str1의 값은 ' + str1);
console.log('str1의 값은 ' + str1 + " str2의 값은 " + str2);
// 10 + ' + ' => '10 + ' 
// '10 + ' 20 => '10 + ' + 20 =>   '10 + 20'
// '10 + 20' + ' = ' => '10 + 20 = '
// '10 + 20 = ' + 10 => '10 + 20 = 10'
// '10 + 20 = 10' + 20 => '10 + 20 = 1020'
console.log(num1 + ' + ' + num2 + ' = ' + num1 + num2 + '입니다');
console.log(num1 + ' + ' + num2 + ' = ' + (num1 + num2) + '입니다');
console.log('');

// [ES2015] 템플릿 리터럴
console.log(`str1의 값은 ${str1}`);
console.log(`str1의 값은 ${str1} str2의 값은 ${str2}`);
console.log(`${num1} + ${num2} = ${num1 + num2}입니다...`);
console.log('');

console.log('---------- 이스케이프 문자 ----------');
// 문자열은 "" 내부에서 '은 그냥 사용 가능. 
// 그 반대 '' 내부에서 "은 그냥 사용 가능
console.log("I'm a boy");
console.log('I"m a boy');
console.log('');

// 이스케이프 문자 => 문자열 내부에서 특별한 기능을 가진 문자를 의미. 
// 사용은 \특수문자 형태로 사용
console.log("I\"m a boy");      // \" 은 \ 다음의 "를 문자열로 처리(문자열 종료가 아님)
console.log('I\'m a boy');      // \' 은 \ 다음의 '를 문자열로 처리(문자열 종료가 아님)
console.log(`I\`m a boy`);      // \` 은 \ 다음의 `를 문자열로 처리(문자열 종료가 아님)

console.log('I\t\tm a boy');    // \t 은 tab을 의미 \t\t 는 탭을 두번 입력
console.log('I\nm a boy');      // \n 은 줄바꿈
console.log('');

console.log('---------- 배열 객체 ----------');
const arr = [10, 11, '문자', 20, true];

// 참조 (값 꺼내기)
console.log(arr[2]);        // '문자'
console.log(arr[0] + 1);    // 11

// 수정
arr[1] = 2000;
console.log(arr);
console.log('');

console.log('---------- 오브젝트 객체 ----------');
// key: value 형태로 묶어놓은 형태. 배열은 [ ]로 묶으며 key가 없이 0, 1, 2 등의 순서로 참조
// 객체는 객체변수명.key 형태로 참조. 배열은 배열변수명[0] 처럼 순서로 참조
const user = {
  name: 'Adam',
  age: 20,
  arr: [10, 20],
  info: {
    tel: '010-2222-2222',
    address: 'Seoul'
  }
}

// 참조
console.log(user.name, user.age);
console.log(user.arr[0], user.arr[1], user.arr[2]);     // 객체는 요소값이 없으면 에러가 아닌 undefined
console.log(user.info.tel, user.info.address, user.info.abc);

