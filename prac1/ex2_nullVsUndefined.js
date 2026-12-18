// null과 undefined
// 두 값은 모두 "값이 없음"을 나타내지만, 발생하는 원인이 다르다.
// undefined: 변수를 선언하고 값을 할당하지 않은 경우 자동으로 부여된다.
// null: 값이 없음을 나타내기 위해 개발자가 의도적으로 할당한다.
//
// [문제] 실행하기 전에 결과를 예상한다.

let a; // 선언만 하고 값을 할당하지 않는다.
let b = null; // null을 의도적으로 할당한다.

console.log(a); // ?
console.log(b); // ?

// typeof 연산자는 값의 타입을 문자열로 반환한다.
console.log(typeof a); // ?
console.log(typeof b); // ? (주의를 요한다.)

// ==는 타입을 변환하여 비교하고, ===는 타입과 값을 모두 비교한다.
console.log(a == b); // ?
console.log(a === b); // ?
