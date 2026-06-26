console.log('---------- Object -----------');
const one = {
  _name: 'ONE',
  _kor: 90,
  _eng: 100,
  _total: 0,
  _avg: 0,

  // 객체 내부에 선언되는 함수를 특별히 메서드라 한다
  // 메서드 내부에서 바깥쪽 요소를 참조하는 경우는 반드시 "this.속성명" 형태로 참조
  onTotal: function () {
    this._total = this._kor + this._eng;
    return this._total;
  },

  // ES2015 (Vue의 options API 기반에서 사용)
  // arguments객체와 constructor가 존재하지 않는다
  onAvg(num) {
    // this._avg = this._total / num;
    this._avg = this.onTotal() / num;
    return this._avg;
  },
  display() {
    console.log(`${this._name}님의 총점은 ${this._total}이고 평균은 ${this._avg}입니다.`);
  },

  // Getter / Setter
  // 구현은 함수 방식. 사용은 변수(프로퍼티) 방식으로 사용
  get name() {
    if (this._kor > 90) return this._name;
    else return '국어 점수가 90점 이상이 되어야 참조 가능합니다'
  },
  // 매개변수는 1개만 허용한다.
  set name(str) {
    if (this._kor > 90) this._name = str;
    else return '국어 점수가 90점 이상이 되어야 수정 가능합니다'
  }
};

console.log('------- 사용 -------');
one.onTotal();
one.onAvg(2);
one.display();
console.log('');

// _가 있어도 수정 가능
one._kor = 95;              // 변경됨

// Getter / Setter
one.name = 'Adam';          // Setter => Setter를 정의하지 않으면 값 참조만 가능. 대입하면 무시됨
console.log(one.name);      // Getter

one._name = 'Eve';
console.log(one._name);
console.log('');


console.log('------- 속성 추가 -------');
// 존재하지 않는 속성에 값을 할당하면 추가
one.address = 'Seoul';

// 메서드도 동적으로 추가 가능
one.show = function () {
  console.log(`SHOW: ${this._name} / ${this._total} / ${this._avg}`);
}
console.log(one.address);
one.show();
console.log('');

console.log('------- 속성 수정 -------');
// 존재하는 속성에 값을 할당하면 변경
one.address = 'Busan';
one.show = function () {
  console.log(`${this._name} / ${this._total} / ${this._avg}`);
}
console.log(one.address);
one.show();
console.log('');

console.log('------- 속성 삭제 -------');
// delete 키워드는 객체의 속성만 삭제. 일반 변수는 삭제 안됨. 배열은 값만 지워짐(안씀)
delete one.address;
delete one.show;      // 메서드 삭제는 () 없이 이름만 호출한다

// console.log(one.address);
// one.show();
console.log('');

console.log('------- 속성 존재 여부 -------');
console.log('_name' in one);        // true => 속성
console.log('display' in one);      // true => 메서드
console.log('name' in one);         // true => Getter
console.log('');

if (!('address' in one)) one.address = 'Seoul';
console.log('');

console.log('------- Key 참조 -------');
// 객체의 프로퍼티명(key)만 추출해서 문자열 배열로 반환
const keys = Object.keys(one);
console.log(keys);              // 배열
console.log('');


console.log(one);
console.log('');

console.log('------- for ~ in -------');
// for ~ of 객체는 지원하지 않는다 (iterable 객체만 지원) - ES2015
for (const key in one) {
  console.log(key, one[key]);
}
console.log('');

console.log('------- symbol key  -------');
// Symbol(식별자) => 중복되지 않는 값을 생성한다
const key1 = Symbol('one');     // 'one'은 구별하기 위한 식별자. 유일한 값은 별개로 생성된다
const key2 = Symbol('one');
const key3 = Symbol.for('share');   // for는 식별자 'share'의 이름이 동일하면 같은 값을 참조한다
const key4 = Symbol.for('share');
console.log(key1 === key2);   // false
console.log(key3 === key4);   // true
console.log(key1 === key3);   // false

const obj = {
  name: 'OBJECT',
  [key1]: 100,
  [key3]: 300,
  [Symbol('내부')]: 'Good Morning',   // 참조 불가 (내부적으로 사용도 불가 - 무슨 키 이름인지 모른다)
  show() {
    console.log(`${this.name} / ${this[key1]} / ${this[key3]} / ${this[Symbol('내부')]} `);
  }
}
obj[key2] = 200;
obj[key4] = 400;        // [key3]: 300, 내용을 덮어씀
obj[Symbol('내부')] = 'Hello World!!';
console.log(obj);

obj.show();
console.log('');

// 키가 외부 변수로 존재하면 참조 가능
obj[key1] = 10000;
console.log(obj);
console.log('');

// 심볼 키만 참조할 수 있는 메서드 (완벽한 숨킴은 아니다)
const sKey = Object.getOwnPropertySymbols(obj);
console.log(sKey);          // 배열 => 정의된 순서별로 정렬된다
console.log(obj[sKey[2]]);
console.log('');


// 이런식으로 생성하면 참조 불가
const three = function (name, id) {
  const idKey = Symbol('ID');

  return {
    name,
    [idKey]: id,

    get getID() {
      return this[idKey]
    }
  }
}
const adam = three('Adam', 1);
console.log(adam);
console.log(adam.getID);
console.log('');


console.log('------- 옵셔널 체이닝 연산자 [ES2015] => ?. -------');
const two = {
  name: 'USER',
  age: 20,
  info: {
    address: 'Seoul',
    tel: '010-2222-2222'
  },
  arr: [10, 11],
  show() {
    console.log(`${this.name} / ${this.info.address} / ${this.arr[0]}`)
  }
};

console.log(two.name, two.age);
console.log(two.info.address, two.info.tel, two.info.abc);
console.log(two.arr[0], two.arr[1], two.arr[2]);
console.log('');


// undefined, null은 undefined.속성명, undefined[0], undefined()는 모두 에러
// ?. 앞을 평가해서 값이 undefined, null이면 ?. 뒤를 평가하지 않고
// undefined, null을 반환하고 종료된다.

// console.log(two.obj.name);       // two.undefined.name
console.log(two.obj?.name);
console.log(two.obj?.name ?? 'UNKNOWN');

// console.log(two.arr1[0]);        // two.undefined[0]
console.log(two.arr1?.[0]);
console.log(two.arr1?.[0] ?? 0);

// console.log(two.display());      // two.undefined()
console.log(two.display?.());
console.log(two.display?.() ?? '함수가 정의되지 않았습니다');
