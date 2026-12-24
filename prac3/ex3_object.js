// 객체: 이름(key)과 값(value)을 짝지어 담는 자료

// 1. 객체 만들기
const user = {
  name: "미림",
  age: 18,
};
console.log(user); // { name: '미림', age: 18 }

// 2. 값 꺼내기
console.log(user.name); // 미림     (점 표기법)
console.log(user["age"]); // 18     (대괄호 표기법)

// 없는 key는 undefined
console.log(user.email); // undefined

// 3. 값 추가 / 수정 / 삭제
user.email = "mirim@example.com"; // 추가
console.log(user);

user.age = 19; // 수정
console.log(user);

delete user.email; // 삭제
console.log(user);

// const로 만들어도 안의 값은 바꿀 수 있다.
// 다만 user = {} 처럼 통째로 바꾸는 건 안 된다.

// 4. 있는지 확인하기
console.log("name" in user); // true
console.log("phone" in user); // false

// 5. 메서드: 객체 안에 들어 있는 함수
const dog = {
  name: "초코",
  bark: function () {
    console.log("멍멍!");
  },
};
dog.bark(); // 멍멍!

// 6. 객체 안에 객체
const student = {
  name: "미림",
  address: {
    city: "서울",
  },
};
console.log(student.address.city); // 서울

// 7. key, value 목록 얻기
console.log(Object.keys(user)); // ['name', 'age']
console.log(Object.values(user)); // ['미림', 19]

// 정리
// 만들기: { key: value }
// 꺼내기: obj.key 또는 obj["key"]
// 바꾸기: 추가 obj.key = 값 / 삭제 delete obj.key
