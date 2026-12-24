// 배열: 순서대로 여러 값을 담는 자료

// 1. 배열 만들기
const fruits = ["사과", "바나나", "포도"];
console.log(fruits); // ['사과', '바나나', '포도']

// 2. 값 꺼내기: 번호(인덱스)는 0부터 시작
console.log(fruits[0]); // 사과
console.log(fruits[1]); // 바나나
console.log(fruits[2]); // 포도
console.log(fruits[5]); // undefined (없는 번호)

// 3. 개수와 마지막 요소
console.log(fruits.length); // 3
console.log(fruits[fruits.length - 1]); // 포도

// 4. 값 바꾸기
fruits[1] = "딸기";
console.log(fruits); // ['사과', '딸기', '포도']

// 5. 추가 / 삭제
const nums = [1, 2, 3];

nums.push(4); // 맨 뒤에 추가
console.log(nums); // [1, 2, 3, 4]

nums.pop(); // 맨 뒤 삭제
console.log(nums); // [1, 2, 3]

nums.unshift(0); // 맨 앞에 추가
console.log(nums); // [0, 1, 2, 3]

nums.shift(); // 맨 앞 삭제
console.log(nums); // [1, 2, 3]

// 6. 있는지 확인
console.log(fruits.includes("포도")); // true
console.log(fruits.includes("수박")); // false

// 7. 하나씩 꺼내 보기
for (const fruit of fruits) {
  console.log(fruit);
}

fruits.forEach((fruit, index) => {
  console.log(index, fruit);
});

// 8. 배열 안에 객체 (자주 쓰는 형태)
const users = [
  { name: "미림", age: 18 },
  { name: "하늘", age: 17 },
];
console.log(users[0].name); // 미림
console.log(users[1].age); // 17

// 정리
// 인덱스는 0부터 시작, 마지막은 length - 1
// push/pop은 뒤에서, unshift/shift는 앞에서 추가/삭제
// 배열도 const로 만들어도 안의 값은 바꿀 수 있다
