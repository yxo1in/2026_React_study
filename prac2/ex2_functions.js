// 함수: 함수 선언식 / 함수 표현식 / 화살표 함수

// 1. 함수 선언식 (Function Declaration)
// function 키워드로 이름을 붙여 선언한다.
function add(a, b) {
  return a + b;
}
console.log(add(1, 2)); // 3

// 호이스팅: 선언식은 선언 전에 호출해도 동작한다.
console.log(greet("미림")); // 안녕, 미림!
function greet(name) {
  return `안녕, ${name}!`;
}

// 매개변수 기본값
function introduce(name, age = 18) {
  console.log(`${name}, ${age}살`);
}
introduce("미림"); // 미림, 18살
introduce("미림", 19); // 미림, 19살

// return이 없으면 undefined를 반환한다.
function noReturn() {}
console.log(noReturn()); // undefined

// 2. 함수 표현식 (Function Expression)
// 함수를 값처럼 변수에 담는다. (이름 없는 익명 함수)
const multiply = function (a, b) {
  return a * b;
};
console.log(multiply(3, 4)); // 12

// 표현식은 호이스팅되지 않는다 → 선언 전에 호출하면 에러
// console.log(sub(5, 2)); // ReferenceError: Cannot access 'sub' before initialization
const sub = function (a, b) {
  return a - b;
};
console.log(sub(5, 2)); // 3

// 3. 화살표 함수 (Arrow Function)
// function 키워드 대신 => 를 사용하는 간결한 표현식
const divide = (a, b) => {
  return a / b;
};
console.log(divide(10, 2)); // 5

// 본문이 한 줄(값 반환)이면 {}와 return 생략 가능
const square = (x) => x * x;
console.log(square(5)); // 25

// 매개변수가 하나면 () 생략 가능
const double = x => x * 2;
console.log(double(7)); // 14

// 매개변수가 없으면 () 필수
const sayHi = () => "Hi!";
console.log(sayHi()); // Hi!

// 객체를 바로 반환할 때는 ()로 감싸야 한다.
const makeUser = (name, age) => ({ name, age });
console.log(makeUser("미림", 18)); // { name: '미림', age: 18 }

// 4. 같은 기능을 세 가지 방식으로
function isEven1(n) {
  return n % 2 === 0;
}
const isEven2 = function (n) {
  return n % 2 === 0;
};
const isEven3 = (n) => n % 2 === 0;
console.log(isEven1(4), isEven2(5), isEven3(6)); // true false true

// 5. 함수를 인자로 넘기기 (콜백 맛보기)
function calc(a, b, operator) {
  return operator(a, b);
}
console.log(calc(10, 5, add)); // 15
console.log(calc(10, 5, (a, b) => a - b)); // 5

// 6. this 차이 (React에서 화살표 함수를 많이 쓰는 이유 중 하나)
const person = {
  name: "미림",
  normal: function () {
    console.log(this.name); // 미림 → 호출한 객체(person)를 가리킴
  },
  arrow: () => {
    console.log(this?.name); // undefined → 화살표 함수는 자신만의 this가 없음
  },
};
person.normal();
person.arrow();

// 정리
// 선언식   : function 이름() {}   → 호이스팅 O
// 표현식   : const 이름 = function() {} → 호이스팅 X
// 화살표   : const 이름 = () => {}  → 간결, 자신만의 this 없음
