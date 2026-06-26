console.log('---------- Promise - ES2015 ----------');
const getResult = (ms, callback) => {
  if (ms < 1000) throw Error('시간이 너무 짧습니다');
  else {
    setTimeout(() => {
      const result = 3000;
      console.log(`result1: ${result}`);

      setTimeout(() => {
        const value = result + 2000;
        console.log(`value: ${value}`);

        callback(value);
      }, result)
    }, ms)
  }
}
const getValue = (x) => {
  setTimeout(() => {
    const value = x + 2000;
    console.log(`last: ${value}`);
  }, x)
}
// getResult(1500, getValue);


const one = function (ms) {
  // resolve => then이 전달한 함수
  // reject => catch가 전달한 함수

  const promise = new Promise((resolve, reject) => {
    if (ms < 1000) reject(new Error('시간이 너무 짧습니다'));
    else {
      setTimeout(() => {
        const result = 3000;
        resolve({ status: 200, statusText: 'OK', result, ok: true });
      }, ms)
    }
  });

  return promise;
}

one(1500)
  .then((resp) => {
    console.log(resp);
    console.log(`Success1: ${resp.result}`);

    return one(2000);     // Promise로 반환. 이 결과는 다음 then이 받아 처리
  })
  .then((resp) => {
    console.log(`Success2: ${resp.result}`);

    return resp.result + 5000;   // Promise로 반환. 이 결과는 다음 then이 받아 처리
  })
  .then((resp) => {
    console.log(resp);
  })
  .catch((err) => {
    console.log(`Error: ${err.message}`);
  })




/*
callback
https://inpa.tistory.com/entry/JS-%F0%9F%93%9A-%EC%9E%90%EB%B0%94%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8-%EC%BD%9C%EB%B0%B1-%ED%95%A8%EC%88%98

event loop
https://inpa.tistory.com/entry/%F0%9F%94%84-%EC%9E%90%EB%B0%94%EC%8A%A4%ED%81%AC%EB%A6%BD%ED%8A%B8-%EC%9D%B4%EB%B2%A4%ED%8A%B8-%EB%A3%A8%ED%94%84-%EA%B5%AC%EC%A1%B0-%EB%8F%99%EC%9E%91-%EC%9B%90%EB%A6%AC
*/


