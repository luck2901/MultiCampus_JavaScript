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