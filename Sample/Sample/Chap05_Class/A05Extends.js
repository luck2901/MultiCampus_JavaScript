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
1. Sub Class에서 constructor를 생략하지 않는 경우 constructor에서는 반드시 super()를 호출해야 한다
2. Sub Class에서 super()는 제일 먼저 기술되어야 한다
3. Sub Class에서 super.methodName()은 수퍼클래스의 프로토타입 메서드를 의미한다
*/

// 부모의 constructor와 동일한 매개변수를 받는 경우 constructor 생략 가능



// 부모의 constructor와 매개변수가 틀긴 경우는 반드시 constructor 정의해야 한다
