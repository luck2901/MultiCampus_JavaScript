console.log('---------- private 속성 정의 -----------');
class Jumsu {
  /*
    ES2022. private 속성 정의 가능
    #이 붙은 변수는 Jumsu라는 클래스에서만 사용 가능한 변수가 된다
    new로 생성한 객체에서는 직접 접근할 수 없다
  */
  #name;
  #kor;
  #eng;
  #total = 0;
  #avg = 0;

  constructor(name, kor, eng) {
    this.#name = name;
    this.#kor = kor;
    this.#eng = eng;
  }

  // 메서드도 private로 선언 가능
  #onTotal() {
    return this.#kor + this.#eng;
  }
  onAvg(num) {
    return this.#onTotal() / num;
  }
  display() {
    console.log(`${this.#name}님의 총점은 ${this.#onTotal()}이고 평균은 ${this.onAvg(2)}입니다`);
  }

  get name() {
    return this.#name;
  }
  set name(name) {
    if (typeof name === 'string') this.#name = name;
  }
}

const nolbu = new Jumsu('NolBu', 20, 90);
console.log(nolbu);

// #이 붙은 속성과 메서드는 생성된 객체에서 접근할 수 없다
// nolbu.#kor = 100;  
console.log(nolbu.onAvg(2));        // 55
// console.log(nolbu.#onTotal());   // Error

nolbu.name = '놀부';
console.log(nolbu.name);
nolbu.display();
