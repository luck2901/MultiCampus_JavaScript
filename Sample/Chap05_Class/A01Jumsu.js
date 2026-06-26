/*
  this는 객체 자신의 프로퍼티나 메서드를 참조하기 위한 자기 참조 변수(self-referencing variable)이다.
  즉 this 바인딩은 호출 방식에 따라 동적으로 결정된다.
  일반 함수로서 호출 => 전역객체
  메서드로 호출 => 메서드를 호출한 객체 마침표 앞의 객체
  생성자 함수로 호출 => 생성자 함수가 생성할 인스턴스
*/
const person = {
  name: 'NolBu',
  kor: 100,
  eng: 80,

  onTotal: function () {
    return this.kor + this.eng;
  },
  onAvg: function () {
    return this.onTotal() / 2;
  },
  display: function () {
    // console.log(this);               // 객체 자체가 this
    console.log(`${this.name}님의 총점은 ${this.onTotal()}이고 평균은 ${this.onAvg()}입니다.`);
  },
};
console.log(person);
person.display();
console.log('');

console.log('----------생성자 함수 ----------');
/*
  동일한 객체 구조를 간편하게 만들 수 있는 방법을 제시한다
  기본은 선언문 방식의 함수로 정의. (표현식 방식 가능 - Arrow 방식은 에러)
  함수명의 첫 글자를 대문자로 정의하는 것이 관례이다
*/
function Jumsu(name, kor, eng) {
  // this = { }       // new로 호출하면 묵시적으로 생성
  this.name = name;
  this.kor = kor;
  this.eng = eng;

  this.onTotal = function () {
    return this.kor + this.eng;
  };
  this.onAvg = function () {
    return this.onTotal() / 2;
  };
  this.display = function () {
    console.log(`${this.name}님의 총점은 ${this.onTotal()}이고 평균은 ${this.onAvg()}입니다.`);
  };

  /*
    // static으로 분리
    this.clzName = '3학년 1반';
    this.getArea = (x, y) => {
      return (x * y) / 2;
    }
  */

  // return this;     // this를 반환
}

// static 정의
Jumsu.clzName = '3학년 1반';
Jumsu.getArea = (x, y) => (x * y) / 2;
console.dir(Jumsu);


// 생성 및 호출
// console.dir(Jumsu);        // prototype의 constructor가 동작한다
const adam = new Jumsu('Adam', 90, 70);
const eve = new Jumsu('Eve', 90, 100);
console.log(adam);
console.log(eve);
adam.display();
eve.display();
console.log('');

/*
  static property, static method
  new로 인해 생성되는 객체에서 개별적으로 사용하지 않고 공통적으로 사용할 변수, 함수를 정의
  함수의 경우는 this를 사용하지 않아야 한다
*/
// console.log(adam.clzName, adam.getArea(10, 20));
// console.log(eve.clzName, eve.getArea(10, 20));

console.log(Jumsu.clzName, Jumsu.getArea(10, 20));
