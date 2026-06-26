// 같은 HTML 내부에서 정의된 자바스크립트 파일은 통합되어 실행된다
// body 내부에서 호출되는 자바스크립트는 보통 화면 표시 목적으로 사용
var z = x + y;

// window => 브라우저를 의미
// document => 컨텐츠가 표시되는 부분(BODY의 부모)
window.document.write('<p>10 + 20 = ' + z + '</p>');      // 이 방식은 사용 안함

// 아직 DOM 구조가 one을 읽기 전. 읽기 전에 참조해서 객체가 없음 => null.innerHTML 상태라 에러
// window.document.getElementById('one').innerHTML = '<p>10 + 20 = ' + z + '</p>';
