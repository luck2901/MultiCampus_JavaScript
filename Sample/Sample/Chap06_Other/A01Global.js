console.log('---------- Global -----------');
// globalThis는 ES2021에서 추가된 전역 객체
console.log(globalThis === window);
console.log('');


console.log('---------- Infinity -----------');
console.log(globalThis.Infinity);         // Infinity



console.log('---------- NaN, isNaN -----------');
console.log(window.NaN);                  // NaN



console.log('---------- parseInt, parseFloat -----------');
console.log(globalThis.parseInt('123.345abc'));
console.log(parseFloat('123.345abc'));
console.log('');


console.log('---------- encodeURI, encodeURIComponent,  -----------');
// Not Escaped => A-Z a-z 0-9 ; , / ? : @ & = + $ - _ . ! ~ * ' ( ) #
let str = encodeURI("한글ab123%^&!@#$*()_-+=");
console.log(str);

// Not Escaped => A-Z a-z 0-9 - _ . ! ~ * ' ( )
str = encodeURIComponent("한글ab123@#$%^&+=!*()_-");
console.log(str);


