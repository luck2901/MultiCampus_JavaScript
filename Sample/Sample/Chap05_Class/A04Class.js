console.log('---------- private 속성 정의 -----------');
class Jumsu {
  /*
    ES2022. private 속성 정의 가능
    #이 붙은 변수는 Jumsu라는 클래스에서만 사용 가능한 변수가 된다
    new로 생성한 객체에서는 직접 접근할 수 없다
  */
  constructor(name, kor, eng) {
    this._name = name;
    this._kor = kor;
    this._eng = eng;
  }

  onTotal() {
    return this._kor + this._eng;
  }
  onAvg(num) {
    return this.onTotal() / num;
  }
  display() {
    console.log(`${this._name}님의 총점은 ${this.onTotal()}이고 평균은 ${this.onAvg(2)}입니다`);
  }

  get name() {
    return this._name;
  }
  set name(name) {
    if (typeof name === 'string') this._name = name;
  }
}

const nolbu = new Jumsu('NolBu', 100, 90);
console.log(nolbu);
