console.log('---------- prototype chain -----------------');
function Jumsu(name, kor, eng) {
  this.name = name;
  this.kor = kor;
  this.eng = eng;

  this.getName = function () {
    return this.name;
  };
  this.onTotal = function () {
    return this.kor + this.eng;
  };
  this.onAvg = function () {
    return this.onTotal() / 2;
  };
  this.display = function () {
    console.log(`${this.name}님의 총점은 ${this.onTotal()}이고 평균은 ${this.onAvg()}입니다.`);
  };
}

console.log('---------- getPrototypeOf -----------------');
// object 객체의 부모 prototype 객체를 참조 - 크롬 전용 속성이었다
// 이제는 표준(권장되지 않는)으로 정의됨