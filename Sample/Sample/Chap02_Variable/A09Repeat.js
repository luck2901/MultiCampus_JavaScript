console.log('---------- for ----------');
// for => 반복 회수가 확정되어 있는 경우 자주 사용
/*
  for구문을 처음 만남: 1번 => 2번(true) => 4번
  for구문을 처음 만남: 1번 => 2번(false) => 5번 반복문을 벗어남

  for를 한번 실행하고 for의 }를 만나면: 3번 => 2번(true) => 4번실행 
  for를 한번 실행하고 for의 }를 만나면: 3번 => 2번(false) => 5번 반복문을 벗어남 
  
  for(1. 변수의 초기화; 2. 조건; 3. 변수의 증감) {
    4. 조건이 참이면 실행할 명령들
    ....
  }
  5. 다음 실행문
*/
let total = 0;
for (let i = 1; i <= 10; i++) {
  total = total + i;
}
console.log(total);

// 홀수의 합
total = 0;
for (let i = 1; i <= 10; i = i + 2) {
  total = total + i;
}
console.log(total);

// 짝수의 합
total = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) total = total + i;
}
console.log(total);

let i = 1;
total = 0;
for (; i <= 10; i++) {
  if (i % 2 === 0) total = total + i;
}
console.log(total);

i = 1;
total = 0;
for (; i <= 10;) {
  if (i % 2 === 0) total = total + i;
  i++
}
console.log(total);
console.log('');


console.log('---------- while ----------');
/*
  while. 반복 횟수를 모르는 경우 자주 사용된다
  Db 데이터를 가져와서 row 수만큼 반복
  while (다음 row 있니) { }
*/
total = 0;
let k = 1;
while (k <= 10) {
  if (k % 2 === 0) total = total + k;
  k++
}
console.log(total);
console.log('');



console.log('---------- do ~ while ----------');
// 값을 받아야 반복을 판단할 수 있는 경우 사용
let kor = 0;



console.log('---------- break / continue----------');
outer: for (let i = 0; i < 3; i++) {
  inner: for (let k = 0; k < 3; k++) {
    if (k === 1) break outer;
  }
};

