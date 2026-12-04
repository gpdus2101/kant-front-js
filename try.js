// 예외 처리 (try...catch...finally)
function parseUser(text) {
    try {
        return JSON.parse(text); // JSON 문자열을 JavaScript 객체로 변환
    } catch (error) {
        console.log('읽기 실패');
        return null; // 파싱 실패 시 null 반환
    } finally {
        console.log('JSON 파싱 작업 종료'); // 성공·실패 여부와 관계없이 실행
    }
}

console.log(parseUser('{"name": "김칸트"}'));
console.log(parseUser('{name: "홍길동"}'));

// 에러 발생 (throw)
function withdraw(balance, amount) {
    // 잔액보다 출금 요청 금액이 큰 경우 예외 발생
    if (amount > balance)
        throw new Error(`잔액이 부족합니다. (잔액: ${balance}원)`);
}

try {
    withdraw(10_000, 20_000);
} catch (error) {
    console.log('실패:', error.message);
}

// 배열 스프레드
const nums = [1, 2, 3];
const total = [...nums, 4, 5];
console.log(total);

// 객체 스프레드
const settings = { theme: 'dark', fontSize: 16 };
const globalSettings = { ...settings, fontFamily: 'nanum gothic' };
console.log(globalSettings);

// 옵셔널 체이닝 (?.)
const user = { name: '김칸트', age: 23, level: 10 };
console.log(user.profile?.image); // 중간 객체가 없으면 undefined 반환
console.log(user.getLevel?.()); // 메서드가 없으면 undefined 반환

// 널 병합 연산자 (??)
// 왼쪽 값이 null 또는 undefined이면 오른쪽 값 반환
console.log(user.level ?? 50);
console.log(user.nickname ?? '익명사용자');
