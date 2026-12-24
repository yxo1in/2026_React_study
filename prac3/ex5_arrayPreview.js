// 배열 메서드 맛보기: map, filter, find
// (정식 수업은 19~21번에서 다시 한다. 지금은 "이런 게 있구나" 정도로!)
// 공통점: 콜백 함수를 받고, 원본 배열은 바꾸지 않는다.

const nums = [1, 2, 3, 4, 5];

// 1. map: 모든 값을 바꿔서 새 배열을 만든다.
const doubled = nums.map((n) => n * 2);
console.log(doubled); // [2, 4, 6, 8, 10]
console.log(nums); // [1, 2, 3, 4, 5] (원본은 그대로)

// 2. filter: 조건에 맞는 값만 골라서 새 배열을 만든다.
const evens = nums.filter((n) => n % 2 === 0);
console.log(evens); // [2, 4]

const bigNums = nums.filter((n) => n > 3);
console.log(bigNums); // [4, 5]

// 3. find: 조건에 맞는 첫 번째 값 하나를 찾는다.
const found = nums.find((n) => n > 3);
console.log(found); // 4

// 못 찾으면 undefined
console.log(nums.find((n) => n > 100)); // undefined

// 4. 객체 배열에 쓰기
const users = [
  { id: 1, name: "미림" },
  { id: 2, name: "하늘" },
  { id: 3, name: "바다" },
];

// 이름만 뽑기
const names = users.map((user) => user.name);
console.log(names); // ['미림', '하늘', '바다']

// id가 2인 사람 찾기
const user2 = users.find((user) => user.id === 2);
console.log(user2); // { id: 2, name: '하늘' }

// id가 2인 사람 빼고 남기기 (삭제할 때 쓰는 방법)
const removed = users.filter((user) => user.id !== 2);
console.log(removed); // [{ id: 1, ... }, { id: 3, ... }]

// 정리
// map    : 값을 바꿔서 새 배열
// filter : 조건에 맞는 것만 새 배열
// find   : 조건에 맞는 첫 번째 하나
// 셋 다 원본을 바꾸지 않는다
