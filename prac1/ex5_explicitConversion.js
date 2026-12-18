// 명시적 형 변환(Explicit Type Conversion)
// 개발자가 함수를 사용하여 값의 타입을 직접 변환하는 것을 말한다.
// 의도가 코드에 드러나므로 암시적 형 변환보다 안전하다.

// 1. 문자열 → 숫자
// Number()는 문자열 전체가 숫자 형식이어야 변환할 수 있다.
console.log(Number("5") + 1); // 6
console.log(Number("5개")); // NaN (Not a Number: 숫자로 변환할 수 없음)
// parseInt()는 앞에서부터 숫자로 해석 가능한 부분만 정수로 변환한다.
console.log(parseInt("5개")); // 5

// 2. 숫자 → 문자열
console.log(String(5) + 1); // 51

// 3. Boolean으로 변환
// false, 0, -0, 0n, "", null, undefined, NaN은 false로 변환된다. (Falsy)
// 그 외의 값은 모두 true로 변환된다. (Truthy)
console.log(Boolean(0)); // false
console.log(Boolean("")); // false
console.log(Boolean("0")); // true (빈 문자열이 아니다.)
console.log(Boolean(1)); // true
