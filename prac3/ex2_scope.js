// 스코프: 변수를 쓸 수 있는 범위

// 1. 전역 스코프: 어디서든 쓸 수 있다.
const globalValue = "전역 변수";

function showGlobal() {
  console.log(globalValue); // 함수 안에서도 쓸 수 있다
}
showGlobal(); // 전역 변수

// 2. 함수 스코프: 함수 안에서 만든 변수는 함수 안에서만 쓸 수 있다.
function makeMessage() {
  const message = "함수 안의 변수";
  console.log(message); // 함수 안에서는 OK
}
makeMessage();
// console.log(message); // 에러! 함수 밖에서는 못 쓴다

// 3. 블록 스코프: { } 안에서 let, const로 만든 변수는 { } 안에서만 쓸 수 있다.
if (true) {
  const inBlock = "if 안의 변수";
  console.log(inBlock); // OK
}
// console.log(inBlock); // 에러! 블록 밖에서는 못 쓴다

for (let i = 0; i < 2; i++) {
  console.log(i); // 0 1
}
// console.log(i); // 에러! i는 for 안에서만 존재

// 4. 안쪽에서는 바깥 변수를 쓸 수 있다. (반대는 안 된다)
const outerValue = "바깥";

function test() {
  const innerValue = "안쪽";
  console.log(outerValue); // 바깥 → 안쪽에서 바깥 변수 사용 OK
  console.log(innerValue); // 안쪽
}
test();
// console.log(innerValue); // 에러! 바깥에서 안쪽 변수 사용 불가

// 5. 같은 이름이면 가까운 쪽이 우선
const color = "빨강";

function paint() {
  const color = "파랑";
  console.log(color); // 파랑 (함수 안의 color)
}
paint();
console.log(color); // 빨강 (바깥 color는 그대로)

// 정리
// 전역: 어디서든 / 함수: 함수 안에서만 / 블록: { } 안에서만
// 안쪽 → 바깥 변수는 쓸 수 있고, 바깥 → 안쪽 변수는 못 쓴다
// let, const는 블록 스코프를 따른다
