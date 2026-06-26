console.log('---------- Object -----------');
const one = {
  _name: 'ONE',
  _kor: 90,
  _eng: 100,
  _total: 0,
  _avg: 0,
  // 객체 내부에 선언되는 함수를 특별히 메서드라 한다
  // 메서드 내부에서 바깥쪽 요소를 참조하는 경우는 반드시 "this.속성명" 형태로 참조

  // ES2015 (Vue의 options API 기반에서 사용)
  // arguments객체와 constructor가 존재하지 않는다

};



console.log('------- 옵셔널 체이닝 연산자 [ES2015] => ?. -------');
const two = {
  name: 'USER',
  age: 20,

  show() {
    console.log(`${this.name} / ${this.info.address} / ${this.arr[0]}`)
  }
};

// ?. 앞을 평가해서 값이 undefined, null이면 ?. 뒤를 평가하지 않고
// undefined, null을 반환하고 종료된다.


console.log('------- 속성 추가 -------');
// 존재하지 않는 속성에 값을 할당하면 추가


// 메서드도 동적으로 추가 가능


console.log('------- 속성 수정 -------');
// 존재하는 속성에 값을 할당하면 변경



console.log('------- 속성 삭제 -------');
// delete 키워드는 객체의 속성만 삭제. 일반 변수는 삭제 안됨. 배열은 값만 지워짐(안씀)



console.log('------- 속성 존재 여부 -------');



console.log('------- Key 참조 -------');
// 객체의 프로퍼티명(key)만 추출해서 문자열 배열로 반환



console.log('------- for ~ in -------');
// for ~ of 객체는 지원하지 않는다 (iterable 객체만 지원) - ES2015



console.log('------- symbol key  -------');
// Symbol(식별자) => 중복되지 않는 값을 생성한다

