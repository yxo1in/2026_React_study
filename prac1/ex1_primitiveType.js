// 원시 타입(Primitive Type)
// 원시 타입은 하나의 값만을 저장하며, 값 자체는 변경할 수 없다.

// 1. Number
// 정수와 실수를 구분하지 않고 모두 Number 타입으로 처리한다.
let age = 18;
let height = 165.5;
console.log(age + 1); // 19
console.log(typeof age, typeof height); // number number

// 2. String
// 문자열은 큰따옴표("), 작은따옴표('), 백틱(`) 중 하나로 감싸 표현한다.
let myName = "미림";
let major = "뉴미디어소프트웨어";
console.log(myName + " " + major); // 미림 뉴미디어소프트웨어

// 템플릿 리터럴은 백틱으로 작성하며, ${} 안에 변수나 표현식을 삽입할 수 있다.
console.log(`안녕! 나는 ${myName}, ${age}살이야`); // 안녕! 나는 미림, 18살이야

// 3. Boolean
// 참(true) 또는 거짓(false) 중 하나의 값을 가지며, 주로 조건 판단에 사용한다.
let isStudent = true;
let isHoliday = false;
console.log(isStudent, isHoliday); // true false
console.log(typeof isStudent); // boolean
