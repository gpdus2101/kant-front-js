// DOM Element 추출
const like = document.querySelector('#like');
const count = document.querySelector('#count');

// 좋아요 누적 변수
let likes = 0;

// 버튼 클릭 이벤트 선언
like.addEventListener('click', (event) => {
    likes += 1;
    count.textContent = likes;
    console.log(event.type, event.target);
});

// 텍스트 변경 이벤트 선언
const memo = document.querySelector('#memo');
const len = document.querySelector('#len');

memo.addEventListener('input', (event) => {
    len.textContent = `${event.target.value.length}/50`;
});

// 새로고침 막기
const signup = document.querySelector('#signup');
const msg = document.querySelector('#msg');

signup.addEventListener('submit', (event) => {
    event.preventDefault(); // 새로고침 막기
    // Object.fromEntries [key, value] 객체를 생성
    const data = Object.fromEntries(new FormData(signup));
    msg.textContent = `${data.nickname}님 환영합니다 !`;
    msg.style.opacity = 1;
    msg.style.visibility = 'visible';

    // form 태그 초기화
    signup.reset();
});
