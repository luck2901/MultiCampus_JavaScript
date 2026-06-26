console.log('---------- Template Literals - 보간법 [ES2015] ----------');
const userName = 'NolBu';
const age = 30;
const address = 'Seoul';

console.log(userName + '님의 나이는 ' + age + '입니다.');
console.log(userName + '님의 나이는 ' + age + '입니다.\n' + userName + '님은 ' + address + '에 거주합니다');
console.log('');

// ES2015
console.log(`${userName}님의 나이는 ${age}입니다`);
console.log(`${userName}님의 나이는 ${age}입니다
${userName}님은     ${address}에    거주합니다.`);


const name = 'Adam';
const x = 10;
const y = 20;
const arr = [10, 11];
const user = { name: 'Eve', age: 20 };

// react => { }, vue, angular => {{ }}
const dom = `<div>
  Name: ${name} <br>
  X: ${x}, Y: ${y} <br>
  표현식은 템플릿 리터널 내부에서 사용 가능<br>
  X > Y: ${x > y} <br>
  Array: ${arr[0]} / ${arr[1]} / ${arr.length} <br>
  연산자: ${arr.length * 100} / ${arr[0] * arr[1]} <br>
  Object: ${user.name} / ${user.age} <br>
  삼항연산자: ${user.name === 'Adam' ? '관리자' : '일반유저'} <br>
</div>
`;

console.log(dom);

// HTML 출력
document.getElementById('app').innerHTML = dom;
