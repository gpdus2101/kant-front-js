// Web API 비동기 처리 (setTimeout)
console.log('1. 시작');

setTimeout(() => {
    console.log('3. 타이머 (1000ms)');
}, 1000);

console.log('2. 종료');

// Promise
// 비동기 작업의 성공(resolve) 또는 실패(reject) 결과를 처리
const success = new Promise((resolve, reject) => {
    // 비동기 작업 시뮬레이션
    // setTimeout(() => resolve('작업 완료'), 1000);
    setTimeout(() => reject('작업 실패'), 1000);
});

console.log('Promise 생성: ', success);

success
    // 작업 성공 시 실행
    .then((result) => {
        console.log('작업 완료 후 처리: ', result);
        console.log('Promise 상태: ', success); // fulfilled
    })

    // 작업 실패 시 실행
    .catch((error) => {
        console.log('작업 실패 후 처리: ', error);
        console.log('Promise 상태: ', success); // rejected
    })

    // 성공·실패와 관계없이 실행
    .finally(() => {
        console.log('비동기 처리 완료');
    });

// async / await
// async 함수는 항상 Promise를 반환
async function getScore() {
    return 100;
}

async function main() {
    // await: Promise가 처리될 때까지 대기
    // const score = await getScore();
    // console.log(score);

    // Fetch API로 서버에 데이터 요청
    const response = await fetch(
        'https://jsonplaceholder.typicode.com/users/1'
    );

    // HTTP 응답 상태 코드 확인
    console.log(response.status);

    // 응답 데이터를 JSON 객체로 변환
    const user = await response.json();
    console.log(user.name);
}

// 비동기 함수 호출
main();

// async 함수의 반환값은 Promise
// const result = getScore();
// console.log(result);
