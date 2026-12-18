// 객체 타입(Object Type)
// 객체 타입은 여러 값이나 기능을 하나의 단위로 묶어 관리한다.

// 1. Object
// 키(key)와 값(value)의 쌍으로 데이터를 저장한다.
let student = {
  name: "미림",
  grade: 2,
  hobby: "코딩",
};
// 값에는 점(.) 표기법 또는 대괄호([]) 표기법으로 접근한다.
console.log(student.name); // 미림
console.log(student["hobby"]); // 코딩

// 2. Array
// 여러 값을 순서대로 저장하며, 인덱스는 0부터 시작한다.
let snacks = ["초코파이", "젤리", "감자칩"];
console.log(snacks[0]); // 초코파이
console.log(snacks.length); // 3 (length는 요소의 개수를 나타낸다.)

// 3. Function
// 특정 작업을 수행하는 코드의 묶음이다.
// 매개변수로 값을 전달받고, return으로 결과를 반환한다.
function sayHello(name) {
  return `안녕, ${name}!`;
}
console.log(sayHello(student.name)); // 안녕, 미림!

console.log(typeof student); // object
console.log(typeof snacks); // object (배열은 객체의 일종이다.)
console.log(typeof sayHello); // function (함수 역시 객체의 일종이다.)
