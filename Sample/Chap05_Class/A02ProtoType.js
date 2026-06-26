console.log('---------- prototype chain -----------------');
function Jumsu(name, kor, eng) {
  this.name = name;
  this.kor = kor;
  this.eng = eng;

  this.getName = function () {
    return this.name;
  };
}

// Jumsu.prototype (생성되는 객체의 부모)  객체에 추가
Jumsu.prototype.onTotal = function () {
  return this.kor + this.eng;
};
Jumsu.prototype.onAvg = function () {
  return this.onTotal() / 2;
};
Jumsu.prototype.display = function () {
  console.log(`${this.name}님의 총점은 ${this.onTotal()}이고 평균은 ${this.onAvg()}입니다.`);
};

console.dir(Jumsu);

const adam = new Jumsu('Adam', 90, 70);
const eve = new Jumsu('Eve', 90, 100);
console.log(adam);
console.log(eve);

adam.display()
eve.display();
console.log('');

console.log('---------- getPrototypeOf -----------------');
// object 객체의 부모 prototype 객체를 참조 - 크롬 전용 속성이었다
// 이제는 표준(권장되지 않는)으로 정의됨

console.log(adam.__proto__);                // 브라우저만 사용 가능
console.log(Object.getPrototypeOf(adam));

console.log(Object.getPrototypeOf(adam) === Jumsu.prototype);   // true
console.log(Object.getPrototypeOf(Jumsu.prototype) === Object.prototype); // true
