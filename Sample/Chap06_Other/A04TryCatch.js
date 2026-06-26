console.log('---------- try ~ catch -----------');
// const num = 10;
// let result = num.toUpperCase();

try {
  const num = 10;
  let result = num.toUpperCase();
} catch (err) {
  console.error(err);
  console.log('잘못 처리되었음');
}

// const badJson = { "name": "Adam" }
// const jsData = JSON.parse(badJson);
// console.log(jsData);
try {
  const badJson = '{ "name": "Adam" }'
  const jsData = JSON.parse(badJson);
  console.log(jsData);
} catch (err) {
  console.error(err);
  console.log(err.message);
}
console.log('');


console.log('---------- 강제 에러 발생 -----------');
let money = 100_000;
const back = (num = 0) => {
  if (money - num < 0) throw new Error('잔금이 부족합니다...');
  else {
    money = money - num;
    console.log(`잔액: ${money}`);
  }
}

try {
  back(50000);
  back(150000);
} catch (err) {
  console.error(err.message);
}

console.log('---------- 프로그램 종료 -----------');