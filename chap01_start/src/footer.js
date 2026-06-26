
// 문서가 다 읽히고 난 후의 위치. 따라서 DOM 조작을 할 목적으로 사용한다

// append는 뒤에 계속 추가
window.document.getElementById('two').append('<p>10 + 20 = ' + z + '</p>');
window.document.getElementById('two').append('<p>추가한 문자</p>');
onAdd();

// A01, A02, A03에는 three가 존재하지 않음 => 각 HTML 파일에서 에러 발생
// window.document.getElementById('three').innerHTML = 'Hello'