console.log('---------- 상속 -----------');
class Jumsu {
  // 생성자 메서드. 반환문을 갖지 않는다.
  constructor(name, kor, eng) {
    this.name = name;
    this.kor = kor;
    this.eng = eng;
  }

  onTotal() {
    return this.kor + this.eng;
  }
  onAvg() {
    return this.onTotal() / 2;
  }
  display() {
    console.log(`${this.name} / ${this.onTotal()} / ${this.onAvg()}`);
  }
}

/*
상속은 기존의 클래스 기반으로 기능을 확장 또는 수정하고자 하는 경우 사용
기존의 클래스는 수정하지 않는다

1. Sub Class에서 constructor를 생략하지 않는 경우 constructor에서는 반드시 super()를 호출해야 한다
2. Sub Class에서 super()는 제일 먼저 기술되어야 한다
3. Sub Class에서 super.methodName()은 수퍼클래스의 프로토타입 메서드를 의미한다
*/

// 수정
// 부모의 constructor와 동일한 매개변수를 받는 경우 constructor 생략 가능
// extends로 Jumsu의 모든 변수와 함수를 물려받아 사용
// new로 생성된 객체 => JumsuTwo prototype => Jumsu prototype => Object prototype
class JumsuTwo extends Jumsu {
  // 메서드의 오버라이드 (부모의 메서드를 재 정의)
  onAvg(num = 2) {
    return this.onTotal() / num;
  }
  display() {
    console.log(`${this.name} - ${this.onTotal()} - ${this.onAvg(2)}`);
  }
  // Object가 가진 기능을 재 정의
  toString() {
    return `[JumsuTwo] ${this.name} - ${this.onTotal()} - ${this.onAvg(2)}`
  }

  // 기능 추가
  getClassName() {
    console.log(`Class의 이름은 JumsuTwo 클래스 입니다`);
  }
}
const adam = new JumsuTwo('Adam', 100, 80);
console.log(adam);
adam.display();
console.log(adam.toString());
adam.getClassName();
console.log('');

// 부모의 constructor와 매개변수가 틀긴 경우는 반드시 constructor 정의해야 한다
class JumsuThree extends Jumsu {
  /*
    constructor(name, kor, eng, math) {
      // 제일먼저 부모의 생성자 메서드를 호출해야 한다
      super();            // 부모의 생성자 메서드 constructor(name, kor, eng)를 호출
      this.name = name;
      this.kor = kor;
      this.eng = eng;
      this.math = math;
    }
  */
  constructor(name, kor, eng, math) {
    // this에 담는 작업을 부모 메서드로 실행
    super(name, kor, eng);
    this.math = math;
  }

  // 오버라이드
  onTotal() {
    return this.kor + this.eng + this.math;
  }
  onAvg() {
    return this.onTotal() / 3;
  }
  toString() {
    return `[JumsuThree] Name: ${this.name}, Kor: ${this.kor}, Eng: ${this.eng}, Math: ${this.math}`
  }

  // 기능 추가
  getClass() {
    return 'Three Class'
  }
}
const eve = new JumsuThree('Eve', 100, 90, 80);
console.log(eve);
eve.display();
console.log(eve.toString());
console.log(eve.getClass());
