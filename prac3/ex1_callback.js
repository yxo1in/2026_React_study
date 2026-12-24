// 콜백 함수: 다른 함수에게 "인자로 넘겨주는 함수"

// 1. 함수도 값이라서 인자로 넘길 수 있다.
function sayHello() {
  console.log("안녕!");
}

function run(fn) {
  fn(); // 받은 함수를 여기서 실행
}

run(sayHello); // 안녕!

// 2. 주의: 넘길 때는 이름만 쓴다. () 를 붙이면 안 된다.
// run(sayHello());  // X → 먼저 실행해 버려서 에러
run(sayHello); // O

// 3. 이름 없이 바로 만들어서 넘기기
run(function () {
  console.log("익명 함수로 넘기기");
});

// 화살표 함수로 넘기기
run(() => {
  console.log("화살표 함수로 넘기기");
});

// 4. 값을 받는 콜백
function repeat(count, callback) {
  for (let i = 1; i <= count; i++) {
    callback(i); // 콜백에 i를 넘겨준다
  }
}

repeat(3, (num) => {
  console.log(`${num}번째`);
});
// 1번째
// 2번째
// 3번째

// 5. 콜백으로 동작 바꾸기
// 같은 함수인데 어떤 콜백을 주느냐에 따라 결과가 달라진다.
function calculate(a, b, operation) {
  return operation(a, b);
}

console.log(calculate(6, 3, (x, y) => x + y)); // 9
console.log(calculate(6, 3, (x, y) => x * y)); // 18

// 6. 이미 써 본 콜백
// forEach도 콜백을 받는 함수다.
[1, 2, 3].forEach((n) => {
  console.log(n * 10); // 10 20 30
});

// 정리
// 콜백 함수 = 다른 함수에 인자로 넘기는 함수
// 넘길 때는 sayHello (O), sayHello() (X)
// 앞으로 배열 메서드, 비동기, React 이벤트에서 계속 나온다
