console.log('---------- 상속 -----------');
class MyArray extends Array {
  average() {
    if (this.length === 0) return 0;

    let total = 0;
    this.forEach(item => total += item)

    return (total / this.length).toFixed(2);
  }
}

const arr = new MyArray(1, 10, 11, 100, 101, 10, 11);
console.log(arr);

const result = arr.average();
console.log(result);
console.log('');


console.log('---------- create -----------');
const parent = {
  onTotal() {
    return this.kor + this.eng;
  },
  onAvg() {
    return this.onTotal() / 2;
  },
  display() {
    console.log(`${this.name}님의 총점은 ${this.onTotal()}이고 평균은 ${this.onAvg()}입니다.`);
  }
}

const adam = { name: 'Adam', kor: 100, eng: 90 }
console.log(adam);

// 객체 생성시 부모 객체를 정해서 생성
const eve = Object.create(parent);
eve.name = 'Eve';
eve.kor = 100;
eve.eng = 90;
console.log(eve);
eve.display();
console.log('');

// ES2015?
// 동적으로 부모를 변경
Object.setPrototypeOf(adam, parent);
console.log(adam);
adam.display();
