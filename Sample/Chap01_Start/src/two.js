// type이 생략되면 type="text/javascript"가 생략된 것으로 취급
var a = 100;

// 기존의 값을 모두 변경
window.document.getElementById('one').innerHTML = '<p>10 + 20 = ' + (z + a) + '</p>';
window.document.getElementById('one').innerHTML = '<p>추가한 문자</p>';
onAdd();
