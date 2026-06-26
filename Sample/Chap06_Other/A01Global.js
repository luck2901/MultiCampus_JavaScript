console.log('---------- Global -----------');
// globalThis는 ES2021에서 추가된 전역 객체
console.log(globalThis === window);

// window의 최상위 객체 => window, Node 환경에서 최상위 객체 => global이 참조된다
// 즉 실행 환경의 최상위 객체를 참조한다
console.log(globalThis);
console.log('');


console.log('---------- Infinity -----------');
console.log(globalThis.Infinity);         // Infinity
console.log(2 / 0);                       // Infinity
console.log(2 / -0);                      // -Infinity
console.log(typeof Infinity);             // number
console.log('');

console.log(Number.Infinity);         // undefined
console.log('');


console.log('---------- NaN, isNaN -----------');
// Not a Number
console.log(window.NaN);                  // NaN
console.log(typeof window.NaN);           // number

const value = Number('ABC');
console.log(value);                 // NaN
console.log(value === NaN);         // false
console.log(NaN === NaN);           // false
console.log('');

console.log(window.isNaN(value));   // true
console.log(window.isNaN('ABC'));   // true
// window의 isNaN는 자동 형변환을 한다 isNaN(true) => isNaN(1)
console.log(window.isNaN(true));    // false  
console.log('');

console.log(Number.isNaN(NaN));     // true
console.log(Number.isNaN(value));   // true

// Number의 isNaN는 값이 NaN가 아니면 모두 false다
console.log(Number.isNaN('ABC'));   // false
// Number의 isNaN는 자동 형변환을 하지 않는다 isNaN(true) => isNaN(1)
console.log(Number.isNaN(true));    // false  
console.log('');

console.log('---------- parseInt, parseFloat -----------');
console.log(globalThis.parseInt('123.345abc'));
console.log(parseFloat('123.345abc'));
console.log('');

console.log(Number.parseInt('123.345abc'));
console.log(Number.parseFloat('123.345abc'));
console.log('');

console.log('---------- encodeURI, encodeURIComponent,  -----------');
// Not Escaped => A-Z a-z 0-9 ; , / ? : @ & = + $ - _ . ! ~ * ' ( ) #
let str = encodeURI("한글ab123%^&!@#$*()_-+=");
console.log(str);

str = decodeURI(str);
console.log(str);
console.log('');

// Not Escaped => A-Z a-z 0-9 - _ . ! ~ * ' ( )
str = encodeURIComponent("한글ab123@#$%^&+=!*()_-");
console.log(str);

str = decodeURIComponent(str);
console.log(str);
