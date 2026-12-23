// 반복문으로 배열과 객체 순회하기
// for / for...in / for...of / forEach

const fruits = ["사과", "바나나", "딸기"];
const student = { name: "미림", age: 18, major: "뉴미디어소프트웨어" };

// 1. 기본 for문
// 시작값; 조건; 증감식으로 반복 횟수를 직접 정한다. 인덱스가 필요할 때 사용한다.
for (let i = 0; i < fruits.length; i++) {
  console.log(i, fruits[i]); // 0 사과 / 1 바나나 / 2 딸기
}

// 거꾸로 순회하기
for (let i = fruits.length - 1; i >= 0; i--) {
  console.log(fruits[i]); // 딸기 / 바나나 / 사과
}

// 2. for...in
// 객체의 "키(key)"를 하나씩 꺼낸다. 주로 객체 순회에 사용한다.
for (let key in student) {
  console.log(key, student[key]); // name 미림 / age 18 / major 뉴미디어소프트웨어
}

// 배열에 for...in을 쓰면 인덱스가 "문자열"로 나온다 → 배열에는 비추천
for (let idx in fruits) {
  console.log(idx, typeof idx); // 0 string / 1 string / 2 string
}

// 3. for...of
// 배열(이터러블)의 "값(value)"을 하나씩 꺼낸다.
for (let fruit of fruits) {
  console.log(fruit); // 사과 / 바나나 / 딸기
}

// 문자열도 이터러블이라 for...of 가능
for (let ch of "Hello") {
  console.log(ch); // H / e / l / l / o
}

// 일반 객체는 이터러블이 아니라서 for...of 바로 사용 불가
// for (let v of student) {} // TypeError: student is not iterable
// → Object.keys / values / entries 로 배열로 바꾸면 사용 가능
for (let value of Object.values(student)) {
  console.log(value); // 미림 / 18 / 뉴미디어소프트웨어
}
for (let [key, value] of Object.entries(student)) {
  console.log(`${key}: ${value}`); // name: 미림 / age: 18 / major: 뉴미디어소프트웨어
}

// 4. forEach
// 배열 메서드. 요소마다 콜백 함수를 실행한다. (값, 인덱스, 원본배열)
fruits.forEach(function (fruit, index) {
  console.log(index, fruit); // 0 사과 / 1 바나나 / 2 딸기
});

// 화살표 함수로 더 짧게
fruits.forEach((fruit) => console.log(`${fruit} 맛있다`));

// forEach는 break / continue를 쓸 수 없다. 중간에 멈춰야 하면 for / for...of 사용
for (let fruit of fruits) {
  if (fruit === "바나나") break;
  console.log(fruit); // 사과
}

// 5. 활용: 배열 합계 구하기 (세 가지 방식 비교)
const scores = [90, 85, 77];

let sum1 = 0;
for (let i = 0; i < scores.length; i++) sum1 += scores[i];

let sum2 = 0;
for (let score of scores) sum2 += score;

let sum3 = 0;
scores.forEach((score) => (sum3 += score));

console.log(sum1, sum2, sum3); // 252 252 252

// 정리
// for      : 인덱스/횟수 제어가 필요할 때
// for...in : 객체의 키 순회
// for...of : 배열·문자열의 값 순회 (break 가능)
// forEach  : 배열의 값 순회 (break 불가, 간결함)
