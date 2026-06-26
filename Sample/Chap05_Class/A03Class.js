console.log('---------- Function -----------');
const Jumsu = (function () {
  function Jumsu(name, kor, eng) {
    this.name = name;
    this.kor = kor;
    this.eng = eng;
  }

  Jumsu.prototype.onTotal = function () {
    return this.kor + this.eng;
  };
  Jumsu.prototype.onAvg = function () {
    return this.onTotal() / 2;
  };
  Jumsu.prototype.display = function () {
    console.log(`${this.name} / ${this.onTotal()} / ${this.onAvg()}`);
  };

  return Jumsu;
})();

const nolbu = new Jumsu('NolBu', 100, 80);
nolbu.display();
console.log(nolbu);
console.log('');

console.log('---------- Class -----------');
/*
  클래스는 함수이며 기존 프로토타입 기반 패턴을 클래스 기반 패턴처럼 사용할 수 있는 문법적 설탕(Syntactic Sugar)이라 할 수 있다
  1. 클래스는 new 없이 호출하면 에러 발생. 생성자 함수는 일반 함수로써 동작
  2. 클래스는 상속을 위해 extends, super 키워드 지원
  3. 클래스는 호이스팅이 발생하지 않는 것처럼 동작한다. 함수는 선언문 방식은 호이스팅이 발생
  4. 클래스 내의 모든 코드는 암묵적으로 strict mode가 지정되어 실행되며 해제 불가.
  5. 클래스 construtor 프로토타입 메서드, 정적 메서드는 모두 프로퍼티 어트리뷰트 [[Enumerable]]의 값이 false다. 즉 열거되지 않는다

  문법적 설탕(Syntactic Sugar)**은 프로그래밍 언어에서 기능적으로는 동일한 작업을 수행하지만 더 간결하거나 읽기 쉬운 코드를 제공하기 위한 문법을 의미
*/

// class 선언 방법
class ClassOne { };
const ClassTwo = class { };

class JumsuTwo {
  // 생성자 메서드 => new JumsuTwo()로 호출되는 메서드
  constructor(name, kor, eng) {
    // this = { }
    this._name = name;
    this._kor = kor;
    this._eng = eng;

    this.getName = function () {
      return this._name;
    }
    // return this;
  }

  // constructor 바깥에 정의한 메서드는 모두 prototype에 정의된다
  onTotal() {
    return this._kor + this._eng;
  };
  onAvg() {
    return this.onTotal() / 2;
  };
  display() {
    console.log(`${this._name} / ${this.onTotal()} / ${this.onAvg()}`);
  };

  // static => 확인은 prototype의 constructor 확인
  static clzName = '3학년 1반';
  static getArea = (x = 0, y = 0) => {
    return (x * y) / 2;
  }

  // Getter/Setter 설정
  get name() {
    if (this._kor > 50) return this._name;
    else return '국어 점수가 50 이하면 조회할 수 없습니다'
  }
  set name(obj) {
    if (this._kor > 50) this._name = obj.name;
    else return '국어 점수가 50 이하면 수정할 수 없습니다'
  }
  get kor() {
    return this._kor
  }
  set kor(num) {
    let value = Number(num);
    if (Number.isNaN(value)) value = 0;
    this._kor = value;
  }
}
const adam = new JumsuTwo('Adam', 90, 70);
const eve = new JumsuTwo('Eve', 90, 100);
console.log(adam);
console.log(eve);

adam.display();
eve.display();
console.log('');

// static 호출
console.log(JumsuTwo.clzName);
console.log(JumsuTwo.getArea(50, 70));
console.log('');

// Getter/Setter
console.log(adam.name);
adam.name = { name: '홍길동', age: 30 };
console.log(adam.name);

adam.kor = 'ABC';
adam.display();
console.log('');

console.log(Object.getPrototypeOf(adam) === JumsuTwo.prototype);      // true

adam._name = 'ADAM';
adam._kor = 100;
adam.display();
